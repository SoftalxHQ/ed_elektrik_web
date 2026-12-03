"use client"

import Link from "next/link"
import { useState } from "react"
import { ArrowUpRight, Menu, X, Zap } from "lucide-react"

const links = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "Contact", href: "/contact" },
]

export function BrandMark({ inverted = false }: { inverted?: boolean }) {
  return (
    <Link href="/" className={`brand-mark${inverted ? " brand-mark-inverted" : ""}`} aria-label="ED Elektriks home">
      <span className="brand-icon"><Zap aria-hidden="true" /></span>
      <span className="brand-copy"><strong>ED <span>ELEKTRIKS</span></strong><small>ENGINEERING · INFRASTRUCTURE · POWER</small></span>
    </Link>
  )
}

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  return (
    <header className="site-header">
      <div className="header-inner page-container">
        <BrandMark />
        <button className="mobile-menu-toggle" type="button" aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav className={`main-nav${open ? " is-open" : ""}`} aria-label="Main navigation">
          {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setOpen(false)}>{link.label}</Link>)}
          <Link className="button button-primary nav-quote" href="/quote" onClick={() => setOpen(false)}>Request a Quote <ArrowUpRight aria-hidden="true" /></Link>
        </nav>
      </div>
    </header>
  )
}
