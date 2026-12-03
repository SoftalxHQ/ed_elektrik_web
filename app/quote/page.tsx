import type { Metadata } from "next"
import { ClipboardCheck, ShieldCheck, Wrench } from "lucide-react"
import { EnquiryForm } from "@/components/enquiry-form"
import { SiteHeader } from "@/components/site-header"
import { SiteFooter } from "@/components/site-footer"

export const metadata: Metadata = { title: "Request a Quote", description: "Request a quote from ED Elektriks for electrical installation, fibre infrastructure, solar, equipment supply or power solutions." }

export default async function QuotePage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const params = await searchParams
  return <><SiteHeader/><main><section className="quote-page-hero"><div className="page-container quote-hero-inner"><span className="eyebrow eyebrow-light">REQUEST A QUOTE</span><h1>A clearer start for your next project.</h1><p>Tell us what you&apos;re planning. Share the details that matter and we can understand your requirements.</p><div className="quote-steps"><span><ClipboardCheck aria-hidden="true"/>Share your requirements</span><span><Wrench aria-hidden="true"/>Describe the project</span><span><ShieldCheck aria-hidden="true"/>Plan a responsible solution</span></div></div></section><section className="section-pad quote-form-section"><div className="page-container quote-layout"><div className="quote-intro"><span className="eyebrow">PROJECT ENQUIRY</span><h2>Request a quote</h2><p>Fields marked as required help us understand the nature and location of your project. Budget and timing are optional.</p><p className="quote-placeholder-note">This form is ready for integration. No enquiry is transmitted or stored until an approved submission service is connected.</p></div><EnquiryForm quote defaultService={params.service}/></div></section></main><SiteFooter/></>
}
