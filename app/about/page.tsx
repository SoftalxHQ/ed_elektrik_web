import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { CtaSection, PageHero, SectionIntro, ValuesSection } from "@/components/site-sections"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export const metadata: Metadata = { title: "About Us", description: "Learn about ED Elektriks: our mission, vision, values and practical approach to electrical engineering and power solutions." }

const approach = ["Understand client requirements", "Plan and develop technical design", "Select and procure suitable equipment", "Install and implement professionally", "Test systems and complete handover", "Provide ongoing support where applicable"]

export default function AboutPage() {
  return <><SiteHeader/><main><PageHero eyebrow="ABOUT ED ELEKTRIKS" title="Built around the work that powers your world." description="A focused electrical engineering and power solutions company, committed to dependable service and thoughtful implementation." image="/images/engineer-installation.png"/>
    <section className="section-pad"><div className="page-container about-intro"><div className="about-heading"><span className="eyebrow">WHO WE ARE</span><h2>Practical engineering. Dependable solutions.</h2></div><div className="about-body"><p>ED Elektriks is an electrical engineering and power solutions company focused on delivering dependable installation, infrastructure and equipment solutions.</p><p>Our work spans electrical installation, fibre infrastructure, electrical design, equipment supply, solar energy and power systems. We work to understand the requirements of each project and bring the right planning and implementation together.</p><Link className="text-link text-link-blue" href="/services">Explore our services <ArrowRight aria-hidden="true"/></Link></div></div></section>
    <section className="section-pad values-section"><div className="page-container"><SectionIntro eyebrow="WHAT GUIDES US" title="Purpose, values and the way we work" text="Our principles shape the way we plan, communicate and deliver on every engagement."/><div className="about-mission-grid"><article className="mission-card"><span>01 / MISSION</span><h2>Our mission</h2><p>To provide reliable electrical engineering, installation and power solutions that meet the evolving needs of our clients.</p></article><article className="mission-card"><span>02 / VISION</span><h2>Our vision</h2><p>To be a trusted provider of electrical, infrastructure and energy solutions.</p></article><article className="mission-card"><span>03 / VALUES</span><h2>Our values</h2><p>Integrity, professionalism, reliability, safety, quality, innovation and customer satisfaction.</p></article></div><div className="about-values-wrap"><ValuesSection/></div></div></section>
    <section className="section-pad"><div className="page-container approach-layout"><div className="approach-copy"><span className="eyebrow">OUR APPROACH</span><h2>Clear steps. Considered delivery.</h2><p>We keep the process practical and transparent, with a focus on the requirements, technical details and handover needs of each project.</p><Link className="text-link text-link-blue" href="/contact">Start a conversation <ArrowRight aria-hidden="true"/></Link></div><ol className="approach-list">{approach.map((item) => <li key={item}>{item}</li>)}</ol></div></section>
    <section className="about-photo-band"><Image src="/images/engineer-installation.png" alt="Engineers collaborating on an electrical installation" fill sizes="100vw"/><div><span className="eyebrow eyebrow-light">ENGINEERED WITH CARE</span><p>Technical capability starts with understanding the people and places that depend on the work.</p></div></section>
    <CtaSection/></main><SiteFooter/></>
}
