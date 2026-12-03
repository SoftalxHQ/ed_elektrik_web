import type { Metadata } from "next"
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react"
import { EnquiryForm } from "@/components/enquiry-form"
import { PageHero } from "@/components/site-sections"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"
import { companyContact } from "@/lib/company-contact"

export const metadata: Metadata = { title: "Contact Us", description: "Contact ED Elektrik about an electrical installation, infrastructure, solar or power project. Share your requirements through our enquiry form." }

const details = [
  { icon: Mail, title: "Business email", value: companyContact.email, href: `mailto:${companyContact.email}` },
  { icon: Phone, title: "Telephone", value: companyContact.phone, href: companyContact.phoneHref },
  { icon: MapPin, title: "Office address", value: companyContact.address },
  { icon: MessageCircle, title: "WhatsApp", value: companyContact.phone, href: companyContact.whatsappHref },
]

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero eyebrow="CONTACT US" title="Tell us about your project." description="Have an installation, infrastructure or power project in mind? Get in touch with ED Elektrik and tell us how we can help." image="/images/engineer-installation.png" />
        <section className="section-pad">
          <div className="page-container contact-layout">
            <aside className="contact-aside">
              <span className="eyebrow">LET&apos;S CONNECT</span>
              <h2>We&apos;re ready to understand what you need.</h2>
              <p>Share a few details and we can start a conversation about the right next steps.</p>
              <div className="contact-list">
                {details.map(({ icon: Icon, title, value, href }) => (
                  <div className="contact-item" key={title}>
                    <span className="contact-icon"><Icon aria-hidden="true" /></span>
                    <div>
                      <span>{title}</span>
                      {href ? <a href={href}><strong>{value}</strong></a> : <strong>{value}</strong>}
                    </div>
                  </div>
                ))}
              </div>
            </aside>
            <EnquiryForm />
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
