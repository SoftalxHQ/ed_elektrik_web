import type { Metadata } from "next"
import { CtaSection, PageHero, SectionIntro } from "@/components/site-sections"
import { ProjectGallery } from "@/components/project-gallery"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export const metadata: Metadata = { title: "Projects", description: "Explore demonstration portfolio entries for ED Elektriks electrical installations, FTTH infrastructure, electrical design, solar and power solutions." }

export default function ProjectsPage() {
  return <><SiteHeader/><main><PageHero eyebrow="OUR PROJECTS" title="The work behind a more connected world." description="Browse examples of the project categories ED Elektriks works across. Portfolio entries below are demonstration content, pending approved project details." image="/images/solar-installation.png"/><section className="projects-page-content"><div className="page-container"><SectionIntro eyebrow="PORTFOLIO" title="Selected project types" text="Filter the portfolio by service category. Sample entries are clearly marked and ready to be replaced with verified, approved work."/><ProjectGallery/></div></section><CtaSection/></main><SiteFooter/></>
}
