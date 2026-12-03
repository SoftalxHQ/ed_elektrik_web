"use client"

import Image from "next/image"
import { useMemo, useState } from "react"
import { projects } from "@/lib/site-data"

const categories = ["All Projects", "Electrical Installation", "FTTH", "Electrical Design", "Solar", "Power Solutions"]

export function ProjectGallery() {
  const [active, setActive] = useState("All Projects")
  const filtered = useMemo(() => active === "All Projects" ? projects : projects.filter((project) => project.category === active), [active])

  return <>
    <div className="project-filters" role="group" aria-label="Filter projects by category">{categories.map((category) => <button key={category} type="button" aria-pressed={active === category} className={active === category ? "filter-button is-active" : "filter-button"} onClick={() => setActive(category)}>{category}</button>)}</div>
    <div className="project-grid project-grid-full" aria-live="polite">{filtered.map((project, index) => <article className="project-card project-card-detail" key={project.title}>
      <div className="project-visual"><Image src={project.image} alt={project.title} fill sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw" className="project-image"/><span className="sample-badge">Demonstration content</span><span className="project-count">0{index + 1}</span></div>
      <div className="project-info"><div className="project-meta"><span>{project.category}</span><span>{project.location}</span></div><h2>{project.title}</h2><p>{project.description}</p><details className="project-details"><summary>View project details</summary><div><h3>Project overview</h3><p>{project.description}</p><h3>Scope of work</h3><p>{project.scope}</p><h3>Challenges &amp; solutions</h3><p>{project.challenge}</p><p className="project-disclaimer">Sample content for layout demonstration. Replace with approved project details and photographs before publication.</p></div></details></div>
    </article>)}</div>
    {!filtered.length && <p className="empty-projects">No demonstration projects in this category yet.</p>}
  </>
}
