import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Check } from "lucide-react"
import { services } from "@/lib/site-data"
import { CtaSection, PageHero } from "@/components/site-sections"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export const metadata: Metadata = { title: "Electrical Services", description: "Explore ED Elektriks services: electrical wiring, FTTH fibre infrastructure, electrical design, equipment supply, solar installation and power solutions." }

export default function ServicesPage() {
  return <><SiteHeader/><main><PageHero eyebrow="OUR SERVICES" title="Electrical, infrastructure & power solutions." description="Technical services shaped around residential, commercial and industrial project requirements." image="/images/engineer-hero.png"/><section className="service-detail-list"><div className="page-container">{services.map((service, index) => <article className="service-detail" id={`service-${index + 1}`} key={service.title}><div className="service-detail-image"><Image src={service.image} alt={`Illustrative image for ${service.title}`} fill sizes="(max-width: 760px) 100vw, 50vw"/></div><div className="service-detail-copy"><span className="eyebrow">SERVICE 0{index + 1}</span><h2>{service.title}</h2><p>{service.detail}</p><h3>Scope of work</h3><ul className="scope-list">{service.scope.map((item) => <li key={item}><Check aria-hidden="true"/>{item}</li>)}</ul><div className="application-note"><strong>Applications</strong><br/>{service.applications}</div><Link className="button button-primary" href={`/quote?service=${encodeURIComponent(service.title)}`}>Request a quote <ArrowUpRight aria-hidden="true"/></Link></div></article>)}</div></section><CtaSection/></main><SiteFooter/></>
}
