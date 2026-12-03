import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { BrandMark } from "@/components/site-header"
import { companyContact } from "@/lib/company-contact"

const services = ["Electrical Wiring & Installation", "FTTH & Fibre Infrastructure", "Electrical Design", "Solar & Renewable Energy"]

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="page-container">
        <div className="footer-main">
          <div className="footer-brand-column">
            <BrandMark inverted />
            <p>Electrical engineering, infrastructure and power solutions built around the way you work and live.</p>
            <Link className="footer-contact-link" href="/contact">Let&apos;s talk about your project <ArrowUpRight aria-hidden="true" /></Link>
          </div>
          <div className="footer-column"><h2>Explore</h2><Link href="/about">About us</Link><Link href="/services">Our services</Link><Link href="/projects">Projects</Link><Link href="/contact">Contact</Link></div>
          <div className="footer-column"><h2>Services</h2>{services.map((service) => <Link href="/services" key={service}>{service}</Link>)}<Link href="/services">View all services</Link></div>
          <div className="footer-column footer-contact">
            <h2>Get in touch</h2>
            <span>Business email <strong><a href={`mailto:${companyContact.email}`}>{companyContact.email}</a></strong></span>
            <span>Telephone <strong><a href={companyContact.phoneHref}>{companyContact.phone}</a></strong></span>
            <span>Office <strong>{companyContact.address}</strong></span>
            <span>WhatsApp <strong><a href={companyContact.whatsappHref} target="_blank" rel="noreferrer">{companyContact.phone}</a></strong></span>
          </div>
        </div>
        <div className="footer-bottom"><span>© {new Date().getFullYear()} ED Elektrik. All rights reserved.</span><div><Link href="/privacy">Privacy policy</Link><Link href="/terms">Terms &amp; conditions</Link><span className="social-placeholder">Social links to be added</span></div></div>
      </div>
    </footer>
  )
}
