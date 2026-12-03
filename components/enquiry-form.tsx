"use client"

import { useState, type FormEvent } from "react"
import { ArrowRight, Paperclip } from "lucide-react"
import { serviceOptions } from "@/lib/site-data"

export function EnquiryForm({ quote = false, defaultService }: { quote?: boolean; defaultService?: string }) {
  const defaultServiceAliases: Record<string, string> = { "FTTH & Fibre Infrastructure": "FTTH Installation", "Solar & Renewable Energy": "Solar Installation" }
  const selectedService = defaultServiceAliases[defaultService ?? ""] ?? defaultService
  const [submitted, setSubmitted] = useState(false)
  const [reference] = useState(() => `ED-${Math.random().toString(36).slice(2, 8).toUpperCase()}`)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!event.currentTarget.reportValidity()) return
    setSubmitted(true)
  }

  return <div className="form-shell">
    <div className="integration-notice" role="note"><strong>Enquiry form setup</strong><span>This website is not connected to an enquiry inbox or database yet. Your details will not be sent or stored.</span></div>
    {submitted ? <div className="form-success" role="status"><span className="success-mark">✓</span><span className="eyebrow">FORM VALIDATED</span><h2>Your {quote ? "quote request" : "enquiry"} is ready.</h2><p>Reference: <strong>{reference}</strong>. This is a demonstration confirmation only; no information has been sent or stored. Connect a secure submission endpoint to receive live enquiries.</p><button className="button button-primary" type="button" onClick={() => setSubmitted(false)}>Edit submission <ArrowRight aria-hidden="true" /></button></div> : <form className="enquiry-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label className="form-field"><span>Full name <b>*</b></span><input name="name" autoComplete="name" placeholder="Your name" required maxLength={120}/></label>
        <label className="form-field"><span>Company name <small>{quote ? "" : "Optional"}</small></span><input name="company" autoComplete="organization" placeholder="Company or organisation" maxLength={160}/></label>
        <label className="form-field"><span>Email address <b>*</b></span><input name="email" type="email" autoComplete="email" placeholder="you@company.com" required maxLength={254}/></label>
        <label className="form-field"><span>Phone number <b>*</b></span><input name="phone" type="tel" autoComplete="tel" placeholder="Include country code" required maxLength={40}/></label>
        <label className="form-field"><span>Service required <b>*</b></span><select name="service" required defaultValue={serviceOptions.includes(selectedService ?? "") ? selectedService : ""}><option value="" disabled>Select a service</option>{serviceOptions.map((service) => <option value={service} key={service}>{service}</option>)}</select></label>
        {quote && <label className="form-field"><span>Project type <b>*</b></span><select name="projectType" required defaultValue=""><option value="" disabled>Select project type</option><option>Residential</option><option>Commercial</option><option>Industrial</option><option>Infrastructure</option><option>Other</option></select></label>}
        <label className="form-field"><span>Project location <b>*</b></span><input name="location" placeholder="City, region or site" required maxLength={200}/></label>
        <label className="form-field"><span>Preferred contact method</span><select name="contactMethod" defaultValue="Email"><option>Email</option><option>Phone</option><option>WhatsApp (number to be configured)</option></select></label>
        {quote && <><label className="form-field"><span>Estimated project budget <small>Optional</small></span><input name="budget" placeholder="e.g. 5,000–10,000" maxLength={100}/></label><label className="form-field"><span>Preferred start date <small>Optional</small></span><input name="startDate" type="date"/></label></>}
        <label className="form-field form-field-wide"><span>Project description <b>*</b></span><textarea name="description" placeholder="Tell us a little about the work you have in mind..." required minLength={10} maxLength={3000} rows={5}/></label>
        {quote && <label className="form-field form-field-wide"><span>Supporting attachments <small>Optional · not uploaded</small></span><span className="file-input-wrap"><Paperclip aria-hidden="true"/><input name="attachments" type="file" multiple accept=".pdf,.jpg,.jpeg,.png,.doc,.docx" aria-label="Add supporting attachments"/><small>PDF, JPG, PNG or Word documents. Files stay on your device in this demo.</small></span></label>}
      </div>
      <div className="form-submit-row"><p>Fields marked <b>*</b> are required. By submitting, you acknowledge this demo form does not transmit your details.</p><button className="button button-primary" type="submit">{quote ? "Submit quote request" : "Send enquiry"}<ArrowRight aria-hidden="true"/></button></div>
    </form>}
  </div>
}
