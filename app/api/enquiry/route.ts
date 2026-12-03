import nodemailer from "nodemailer"
import { NextResponse } from "next/server"
import { serviceOptions } from "@/lib/site-data"
import { clientIp, verifyTurnstile } from "@/lib/turnstile"

export const runtime = "nodejs"

const MAX = {
  name: 120,
  company: 160,
  email: 254,
  phone: 40,
  location: 200,
  description: 3000,
  budget: 100,
  contactMethod: 40,
  projectType: 40,
  startDate: 20,
}

function str(value: unknown, max: number) {
  if (typeof value !== "string") return ""
  return value.trim().slice(0, max)
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
}

export async function POST(request: Request) {
  let payload: Record<string, unknown>
  try {
    payload = await request.json()
  } catch {
    return NextResponse.json({ message: "Invalid request." }, { status: 400 })
  }

  if (str(payload.website, 200)) {
    return NextResponse.json({ message: "Unable to send your enquiry." }, { status: 400 })
  }

  const kind = payload.kind === "quote" ? "quote" : "contact"
  const name = str(payload.name, MAX.name)
  const email = str(payload.email, MAX.email)
  const phone = str(payload.phone, MAX.phone)
  const service = str(payload.service, 120)
  const location = str(payload.location, MAX.location)
  const description = str(payload.description, MAX.description)
  const company = str(payload.company, MAX.company)
  const contactMethod = str(payload.contactMethod, MAX.contactMethod)
  const projectType = str(payload.projectType, MAX.projectType)
  const budget = str(payload.budget, MAX.budget)
  const startDate = str(payload.startDate, MAX.startDate)
  const turnstileToken = str(payload.turnstileToken, 2048)

  if (!name || !isEmail(email) || !phone || !serviceOptions.includes(service) || !location || description.length < 10) {
    return NextResponse.json({ message: "Please complete the required fields." }, { status: 400 })
  }
  if (kind === "quote" && !projectType) {
    return NextResponse.json({ message: "Please complete the required fields." }, { status: 400 })
  }

  try {
    const passed = await verifyTurnstile(turnstileToken, clientIp(request.headers), kind)
    if (!passed) {
      return NextResponse.json({ message: "Please complete the verification check." }, { status: 400 })
    }
  } catch (error) {
    console.error("Turnstile is not configured for enquiries", error)
    return NextResponse.json({ message: "Verification is not configured on this deployment." }, { status: 503 })
  }

  const host = process.env.SMTP_HOST?.trim()
  const user = process.env.SMTP_USER?.trim() ?? ""
  const pass = process.env.SMTP_PASS ?? ""
  const from = process.env.SMTP_FROM?.trim() || "ED Elektrik <noreply@edelektrik.com>"
  const to = process.env.ENQUIRY_TO?.trim() || "hello@edelektrik.com"
  const port = Number(process.env.SMTP_PORT ?? 587)

  if (!host || !user || !pass) {
    console.error("SMTP is not configured for enquiries")
    return NextResponse.json({ message: "Mail is not configured on this deployment." }, { status: 503 })
  }

  const subject = kind === "quote" ? `Quote request: ${service}` : `Website enquiry: ${service}`
  const lines = [
    `Kind: ${kind}`,
    `Name: ${name}`,
    company ? `Company: ${company}` : null,
    `Email: ${email}`,
    `Phone: ${phone}`,
    `Service: ${service}`,
    kind === "quote" ? `Project type: ${projectType}` : null,
    `Location: ${location}`,
    contactMethod ? `Preferred contact: ${contactMethod}` : null,
    budget ? `Budget: ${budget}` : null,
    startDate ? `Preferred start: ${startDate}` : null,
    "",
    description,
  ].filter((line) => line !== null)

  const text = lines.join("\n")
  const html = `<pre style="font-family:ui-sans-serif,system-ui,sans-serif;white-space:pre-wrap">${escapeHtml(text)}</pre>`

  try {
    const transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    })
    await transporter.sendMail({
      from,
      to,
      replyTo: email,
      subject,
      text,
      html,
    })
  } catch {
    return NextResponse.json({ message: "Unable to send your enquiry." }, { status: 502 })
  }

  return NextResponse.json({ ok: true })
}

function escapeHtml(value: string) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
}
