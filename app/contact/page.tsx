import type { Metadata } from "next"
import { Mail, MapPin, MessageCircle, Phone, Clock3 } from "lucide-react"
import { EnquiryForm } from "@/components/enquiry-form"
import { PageHero } from "@/components/site-sections"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export const metadata: Metadata = { title: "Contact Us", description: "Contact ED Elektriks about an electrical installation, infrastructure, solar or power project. Share your requirements through our enquiry form." }

const details = [{ icon: Mail, title: "Business email", value: "Add business email" }, { icon: Phone, title: "Telephone", value: "Add telephone number" }, { icon: MapPin, title: "Office address", value: "Add office address" }, { icon: Clock3, title: "Business hours", value: "Add business hours" }, { icon: MessageCircle, title: "WhatsApp", value: "WhatsApp number to be configured" }]

export default function ContactPage() {
  return <><SiteHeader/><main><PageHero eyebrow="CONTACT US" title="Tell us about your project." description="Have an installation, infrastructure or power project in mind? Get in touch with ED Elektriks and tell us how we can help." image="/images/engineer-installation.png"/><section className="section-pad"><div className="page-container contact-layout"><aside className="contact-aside"><span className="eyebrow">LET&apos;S CONNECT</span><h2>We&apos;re ready to understand what you need.</h2><p>Share a few details and we can start a conversation about the right next steps.</p><div className="contact-list">{details.map(({ icon: Icon, title, value }) => <div className="contact-item" key={title}><span className="contact-icon"><Icon aria-hidden="true"/></span><div><span>{title}</span><strong>{value}</strong></div></div>)}</div><div className="contact-availability">Contact information is intentionally shown as a placeholder until verified business details are provided. WhatsApp enquiry link can be activated once a business number is configured.</div></aside><EnquiryForm/></div></section></main><SiteFooter/></>
}
