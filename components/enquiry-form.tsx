"use client"

import { useState, type FormEvent } from "react"
import { ArrowRight } from "lucide-react"
import { TurnstileField } from "@/components/turnstile-field"
import { serviceOptions } from "@/lib/site-data"

export function EnquiryForm({ quote = false, defaultService }: { quote?: boolean; defaultService?: string }) {
  const defaultServiceAliases: Record<string, string> = { "FTTH & Fibre Infrastructure": "FTTH Installation", "Solar & Renewable Energy": "Solar Installation" }
  const selectedService = defaultServiceAliases[defaultService ?? ""] ?? defaultService
  const [submitted, setSubmitted] = useState(false)
  const [pending, setPending] = useState(false)
  const [error, setError] = useState("")
  const [turnstileToken, setTurnstileToken] = useState("")
  const [turnstileReset, setTurnstileReset] = useState(0)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    if (!form.reportValidity()) return
    if (!turnstileToken) {
      setError("Please complete the verification check.")
      return
    }
    const data = new FormData(form)
    setPending(true)
    setError("")
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          kind: quote ? "quote" : "contact",
          name: data.get("name"),
          company: data.get("company"),
          email: data.get("email"),
          phone: data.get("phone"),
          service: data.get("service"),
          projectType: data.get("projectType"),
          location: data.get("location"),
          contactMethod: data.get("contactMethod"),
          budget: data.get("budget"),
          startDate: data.get("startDate"),
          description: data.get("description"),
          website: data.get("website"),
          turnstileToken,
        }),
      })
      const result = (await response.json().catch(() => ({}))) as { message?: string }
      if (!response.ok) {
        setError(result.message || "Unable to send your enquiry.")
        setTurnstileReset((count) => count + 1)
        return
      }
      setSubmitted(true)
    } catch {
      setError("Unable to send your enquiry.")
      setTurnstileReset((count) => count + 1)
    } finally {
      setPending(false)
    }
  }

  return (
    <div className="form-shell">
      {submitted ? (
        <div className="form-success" role="status">
          <span className="success-mark">✓</span>
          <span className="eyebrow">ENQUIRY SENT</span>
          <h2>Thank you. We have received your {quote ? "quote request" : "enquiry"}.</h2>
          <p>A member of the ED Elektrik team will follow up using the contact details you provided.</p>
        </div>
      ) : (
        <form className="enquiry-form" onSubmit={handleSubmit}>
          <div className="honeypot-field" aria-hidden="true">
            <label htmlFor="company-website">Company website</label>
            <input id="company-website" name="website" tabIndex={-1} autoComplete="off" />
          </div>
          <div className="form-grid">
            <label className="form-field"><span>Full name <b>*</b></span><input name="name" autoComplete="name" placeholder="Your name" required maxLength={120} /></label>
            <label className="form-field"><span>Company name <small>{quote ? "" : "Optional"}</small></span><input name="company" autoComplete="organization" placeholder="Company or organisation" maxLength={160} /></label>
            <label className="form-field"><span>Email address <b>*</b></span><input name="email" type="email" autoComplete="email" placeholder="you@company.com" required maxLength={254} /></label>
            <label className="form-field"><span>Phone number <b>*</b></span><input name="phone" type="tel" autoComplete="tel" placeholder="08165877368" required maxLength={40} /></label>
            <label className="form-field"><span>Service required <b>*</b></span><select name="service" required defaultValue={serviceOptions.includes(selectedService ?? "") ? selectedService : ""}><option value="" disabled>Select a service</option>{serviceOptions.map((service) => <option value={service} key={service}>{service}</option>)}</select></label>
            {quote && <label className="form-field"><span>Project type <b>*</b></span><select name="projectType" required defaultValue=""><option value="" disabled>Select project type</option><option>Residential</option><option>Commercial</option><option>Industrial</option><option>Infrastructure</option><option>Other</option></select></label>}
            <label className="form-field"><span>Project location <b>*</b></span><input name="location" placeholder="City, region or site" required maxLength={200} /></label>
            <label className="form-field"><span>Preferred contact method</span><select name="contactMethod" defaultValue="Email"><option>Email</option><option>Phone</option><option>WhatsApp</option></select></label>
            {quote && <><label className="form-field"><span>Estimated project budget <small>Optional</small></span><input name="budget" placeholder="e.g. 5,000–10,000" maxLength={100} /></label><label className="form-field"><span>Preferred start date <small>Optional</small></span><input name="startDate" type="date" /></label></>}
            <label className="form-field form-field-wide"><span>Project description <b>*</b></span><textarea name="description" placeholder="Tell us a little about the work you have in mind..." required minLength={10} maxLength={3000} rows={5} /></label>
          </div>
          <TurnstileField action={quote ? "quote" : "contact"} onToken={setTurnstileToken} resetSignal={turnstileReset} />
          {error ? <p className="form-error" role="alert">{error}</p> : null}
          <div className="form-submit-row">
            <p>Fields marked <b>*</b> are required. Your enquiry is sent to ED Elektrik and is protected by Cloudflare Turnstile.</p>
            <button className="button button-primary" type="submit" disabled={pending || !turnstileToken}>{pending ? "Sending…" : quote ? "Submit quote request" : "Send enquiry"}<ArrowRight aria-hidden="true" /></button>
          </div>
        </form>
      )}
    </div>
  )
}
