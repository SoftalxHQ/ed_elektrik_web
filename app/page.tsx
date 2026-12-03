import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Check } from "lucide-react"
import { CtaSection, FeaturedProjects, SectionIntro, ServiceGrid, ValuesSection } from "@/components/site-sections"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"

export default function HomePage() {
  return <>
    <SiteHeader />
    <main>
      <section className="home-hero">
        <div className="page-container home-hero-inner">
          <div className="home-hero-content"><span className="eyebrow"><span className="eyebrow-dot"/>ELECTRICAL ENGINEERING · INFRASTRUCTURE · POWER</span><h1>Powering Connections.<br/><em>Engineering Possibilities.</em></h1><p>Engineering reliable electrical, fibre infrastructure and energy solutions for businesses, homes and modern infrastructure.</p><div className="hero-actions"><Link className="button button-primary" href="/services">Explore our services <ArrowRight aria-hidden="true"/></Link><Link className="button button-outline-ink" href="/quote">Request a quote <ArrowUpRight aria-hidden="true"/></Link></div><span className="hero-scroll-note"><span/>Built for what powers you</span></div>
          <div className="hero-photo-column"><div className="hero-photo-frame"><Image src="/images/engineer-hero.png" alt="Electrical engineer inspecting a commercial switchgear installation" fill priority sizes="(max-width: 760px) 100vw, 52vw" className="home-hero-image"/><div className="hero-image-caption"><span>01 / 06</span><span>ENGINEERED FOR EVERY CONNECTION</span></div></div><span className="hero-side-note" aria-hidden="true">ED ELEKTRIKS / TECHNICAL SERVICES</span><span className="hero-accent-mark" aria-hidden="true">ED<span>.</span></span></div>
        </div>
      </section>
      <div className="service-strip" aria-label="Our service areas"><div className="page-container service-strip-inner"><span className="service-strip-label">WHAT WE CONNECT</span><span>ELECTRICAL INSTALLATION</span><i aria-hidden="true"/><span>FTTH INFRASTRUCTURE</span><i aria-hidden="true"/><span>SOLAR ENERGY</span><i aria-hidden="true"/><span>POWER SYSTEMS</span><i aria-hidden="true"/><span>EQUIPMENT SUPPLY</span></div></div>
      <section className="intro-section section-pad"><div className="page-container intro-grid"><div className="intro-image-wrap"><Image src="/images/engineer-installation.png" alt="Electrical engineers reviewing an installation together" fill sizes="(max-width: 760px) 100vw, 50vw" className="cover-image"/><div className="image-caption"><span className="caption-line"/>Practical expertise. Thoughtful delivery.</div><div className="image-mark">ED<span>.</span></div></div><div className="intro-copy"><span className="eyebrow">WHO WE ARE</span><h2>Engineering the Infrastructure Behind Everyday Life.</h2><p>ED Elektriks delivers electrical engineering, installation and power solutions designed to meet the needs of residential, commercial and industrial clients. We combine technical expertise, quality equipment and practical implementation to deliver reliable results.</p><ul className="check-list"><li><Check aria-hidden="true"/>Built around your project requirements</li><li><Check aria-hidden="true"/>From technical planning to implementation</li><li><Check aria-hidden="true"/>Quality-minded and safety-conscious</li></ul><Link className="text-link text-link-blue" href="/about">Learn more about us <ArrowRight aria-hidden="true"/></Link></div></div></section>
      <section className="services-section section-pad"><div className="page-container"><SectionIntro eyebrow="OUR CAPABILITIES" title="Infrastructure for what comes next." text="From the first connection to the power behind it, explore the work we do to keep people, places and businesses moving."/><ServiceGrid/></div></section>
      <section className="why-section section-pad"><div className="page-container why-layout"><div className="why-copy"><span className="eyebrow eyebrow-light">WHY ED ELEKTRIKS</span><h2>Built on Precision.<br/>Driven by Reliability.</h2><p>Every project has its own demands. Our approach puts clear communication, technical thinking and responsible execution at the centre of the work.</p><Link className="button button-outline-light" href="/about">Our approach <ArrowRight aria-hidden="true"/></Link></div><ValuesSection/></div></section>
      <section className="projects-section section-pad"><div className="page-container"><div className="section-heading-row"><SectionIntro eyebrow="SELECTED WORK" title="Our work in action" text="A glimpse of the types of projects we work across. Sample content is shown until approved project information is available."/><Link className="text-link text-link-blue heading-link" href="/projects">View all projects <ArrowUpRight aria-hidden="true"/></Link></div><FeaturedProjects/></div></section>
      <CtaSection />
    </main>
    <SiteFooter />
  </>
}
