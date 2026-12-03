import Image from "next/image"
import Link from "next/link"
import { ArrowRight, ArrowUpRight, Check } from "lucide-react"
import { projects, services, values } from "@/lib/site-data"

export function SectionIntro({ eyebrow, title, text, light = false }: { eyebrow: string; title: string; text?: string; light?: boolean }) {
  return <div className={`section-intro${light ? " section-intro-light" : ""}`}><span className="eyebrow">{eyebrow}</span><h2>{title}</h2>{text && <p>{text}</p>}</div>
}

export function ServiceGrid({ limit }: { limit?: number }) {
  return <div className="service-grid">{services.slice(0, limit).map((service, index) => {
    const Icon = service.icon
    return <article className={`service-card service-card-${index + 1}`} key={service.title}>
      {index < 5 && <div className="service-card-image"><Image src={service.image} alt="" fill sizes="(max-width: 760px) 100vw, (max-width: 1050px) 50vw, 38vw" className="service-card-photo" /></div>}
      <div className="service-card-copy"><div className="service-card-top"><span className="service-icon"><Icon aria-hidden="true" /></span><span className="service-index">0{index + 1} / 06</span></div>
      <h3>{service.title}</h3><p>{service.short}</p>
      <Link className="text-link" href={`/services#service-${index + 1}`}>Learn more <ArrowRight aria-hidden="true" /></Link></div>
    </article>
  })}</div>
}

export function ValuesSection() {
  return <div className="values-grid">{values.map((value, index) => <article className="value-item" key={value.title}><span className="value-check"><Check aria-hidden="true" /></span><div><span className="value-number">0{index + 1}</span><h3>{value.title}</h3><p>{value.text}</p></div></article>)}</div>
}

export function FeaturedProjects({ limit = 3 }: { limit?: number }) {
  return <div className="project-grid">{projects.slice(0, limit).map((project) => <article className="project-card" key={project.title}>
    <Link href="/projects" className="project-image-link" aria-label={`View demonstration portfolio including ${project.title}`}><Image src={project.image} alt={project.title} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" className="project-image" /></Link>
    <div className="project-info"><div className="project-meta"><span>{project.category}</span><span>Sample content</span></div><h3>{project.title}</h3><p>{project.description}</p><span className="project-location">{project.location}</span></div>
  </article>)}</div>
}

export function CtaSection() {
  return <section className="cta-section"><div className="cta-inner page-container"><div><span className="eyebrow eyebrow-light">START A CONVERSATION</span><h2>Have a Project in Mind?</h2><p>Let&apos;s discuss how ED Elektriks can help bring your next electrical, infrastructure or power project to life.</p></div><div className="cta-actions"><Link className="button button-primary" href="/quote">Request a quote <ArrowUpRight aria-hidden="true" /></Link><Link className="button button-outline-light" href="/contact">Contact our team <ArrowRight aria-hidden="true" /></Link></div></div><div className="cta-mark" aria-hidden="true">ED<span>.</span></div></section>
}

export function PageHero({ eyebrow, title, description, image }: { eyebrow: string; title: string; description: string; image: string }) {
  return <section className="page-hero"><Image src={image} alt="" fill priority sizes="100vw" className="page-hero-image"/><div className="page-hero-shade"/><div className="page-container page-hero-content"><span className="eyebrow eyebrow-light">{eyebrow}</span><h1>{title}</h1><p>{description}</p><div className="breadcrumb"><Link href="/">Home</Link><span>/</span><span>{eyebrow}</span></div></div></section>
}
