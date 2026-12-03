function expectedHostnames() {
  const fromEnv = (process.env.TURNSTILE_HOSTNAMES ?? "")
    .split(",")
    .map((hostname) => hostname.trim())
    .filter(Boolean)
  if (fromEnv.length) return new Set(fromEnv)
  if (process.env.NODE_ENV === "production") {
    return new Set(["edelektrik.com", "www.edelektrik.com"])
  }
  return new Set(["localhost", "127.0.0.1"])
}

export async function verifyTurnstile(token: string | undefined, ip: string | undefined, action: string) {
  const secret = process.env.TURNSTILE_SECRET_KEY?.trim() || process.env.TURNSTILE_SECRET?.trim()
  if (process.env.NODE_ENV === "production" && !secret) {
    throw new Error("TURNSTILE_SECRET_KEY is not configured")
  }
  if (!secret) return process.env.NODE_ENV === "test"
  if (typeof token !== "string" || token.length === 0 || token.length > 2048) return false

  const hosts = expectedHostnames()
  if (hosts.size === 0) return false

  let result: { success?: boolean; action?: string; hostname?: string }
  try {
    const response = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      signal: AbortSignal.timeout(10_000),
      body: new URLSearchParams({
        secret,
        response: token,
        ...(ip ? { remoteip: ip } : {}),
      }),
    })
    if (!response.ok) return false
    result = (await response.json()) as { success?: boolean; action?: string; hostname?: string }
  } catch {
    return false
  }

  return result.success === true && result.action === action && typeof result.hostname === "string" && hosts.has(result.hostname)
}

export function clientIp(headers: Headers) {
  return headers.get("cf-connecting-ip") ?? headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? undefined
}
