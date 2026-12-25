import Link from "next/link";
import { ArrowRight, Building2, FileCheck2, ShieldCheck } from "lucide-react";
import { COMPANY_PROFILE, SYSTEMS_CATALOG } from "@/.github/data/projects";
import ClientLogoWall from "@/components/ClientLogoWall";
import ArchiveDossierBanner from "@/components/ArchiveDossierBanner";

const partnerPillars = [
  {
    icon: Building2,
    title: "Subcontractor & BOQ Execution",
    detail:
      "Site-verified measurements, shop drawings, and phased deliveries aligned with main contractor schedules.",
  },
  {
    icon: FileCheck2,
    title: "Multi-System Envelope Scope",
    detail:
      "Windows, curtain walls, frameless glass doors, partitions, custom blinds, burglary proof, and roofing under one desk.",
  },
  {
    icon: ShieldCheck,
    title: "Regional & Nationwide Mobilization",
    detail:
      "Coordinated from Ilupeju, Lagos across Ogun, Oyo, Osun, Kogi (Lokoja), and priority corridors nationwide.",
  },
];

export default function HomePage() {
  const { priorityWhatsApp, secondaryLines } = COMPANY_PROFILE.contacts;
  const primaryCallLine = secondaryLines[0];
  const heroWaHref = `${priorityWhatsApp.href}?text=${encodeURIComponent(
    "Hello Yusfaith Aluminium, I would like to schedule a site measurement."
  )}`;

  return (
    <div>
      {/* Asymmetric Editorial Hero */}
      <section className="bg-surface border-b border-aluminium">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-steel-accent mb-4">
              Architectural Aluminium & Glazing Contractor
            </p>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-slate-ink leading-[1.12] mb-6">
              Precision-fabricated aluminium facades, windows, and glazing built
              to outlast the building.
            </h1>
            <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl mb-8">
              From Ilupeju, Lagos to commercial and residential sites across
              Ogun, Oyo, Osun, Lokoja, and nationwide — we deliver accurate
              site measurement, heavy-gauge profiles, and neat finishing.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={heroWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-steel-accent text-white text-sm font-semibold rounded-sm hover:bg-steel-hover transition-colors"
              >
                WhatsApp Project Desk ({priorityWhatsApp.display})
              </a>
              <Link
                href="/services"
                className="px-6 py-3 bg-surface border border-aluminium text-slate-ink text-sm font-semibold rounded-sm hover:border-slate-400 transition-colors"
              >
                View Systems & Projects
              </Link>
            </div>
          </div>
          {/* Framed Hero Photo */}
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] bg-concrete border border-aluminium rounded-md overflow-hidden">
              <img
                src="/images/projects/abacha-estate-ikoyi-duplex-facade.jpg"
                alt="Completed architectural aluminium and glazing facade at Abacha Estate, Ikoyi"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Hairline-Ruled Specification Strip */}
      <section className="bg-concrete border-b border-aluminium">
        <div className="max-w-7xl mx-auto px-6 py-8 md:py-10 grid grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-aluminium">
          {COMPANY_PROFILE.metrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={idx === 0 ? "pt-2 sm:pt-0 sm:pr-4" : "pt-4 sm:pt-0 sm:px-6"}
            >
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 mb-1.5">
                {metric.label}
              </p>
              <p className="text-xl md:text-2xl font-bold tracking-tight text-slate-ink tabular-nums">
                {metric.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Prominent 17-Page Dossier Showcase (Homepage Hero Variant) */}
      <ArchiveDossierBanner variant="hero" />

      {/* B2B Partner Framing */}
      <section className="bg-surface py-14 border-b border-aluminium">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-steel-accent mb-2">
              B2B Subcontracting & Co-Contracting
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-ink">
              Built for architects, main contractors, and developers
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {partnerPillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="border border-aluminium bg-alabaster rounded-sm p-5"
                >
                  <Icon className="h-5 w-5 text-steel-accent mb-3" />
                  <h3 className="text-base font-semibold text-slate-ink mb-2">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {pillar.detail}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Systems (Editorial Ledger Layout) */}
      <section className="bg-alabaster py-20 border-b border-aluminium">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-steel-accent mb-2">
                Core Capabilities
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-slate-ink">
                Systems we fabricate and install
              </h2>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-steel-accent hover:underline underline-offset-4"
            >
              <span>Explore full specifications</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="border-t border-aluminium">
            {SYSTEMS_CATALOG.map((item) => (
              <div
                key={item.code}
                className="py-7 border-b border-aluminium grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <span className="md:col-span-2 text-xs font-semibold tracking-wider text-slate-500 tabular-nums">
                  {item.code}
                </span>
                <h3 className="md:col-span-4 text-lg font-semibold text-slate-ink">
                  {item.name}
                </h3>
                <p className="md:col-span-6 text-sm text-slate-600 leading-relaxed">
                  {item.spec}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Sectors Proof Wall */}
      <section className="bg-surface py-16 border-b border-aluminium">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-steel-accent mb-2">
                Track Record & Sectors
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-slate-ink">
                Institutional, industrial, and corporate clients
              </h2>
            </div>
            <Link
              href="/about"
              className="text-sm font-semibold text-steel-accent hover:underline underline-offset-4"
            >
              Credentials & CSR
            </Link>
          </div>
          <ClientLogoWall />
        </div>
      </section>

      {/* Bottom Technical CTA Strip */}
      <section className="bg-alabaster py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-ink mb-2">
              Need a site measurement or bill of quantities?
            </h2>
            <p className="text-sm text-slate-600">
              Send your architectural drawings or BOQ to our Ilupeju desk for a
              direct fabrication or co-contracting estimate.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={primaryCallLine.telHref}
              className="px-5 py-2.5 border border-aluminium bg-surface text-slate-ink text-sm font-semibold rounded-sm hover:border-slate-400 transition-colors tabular-nums"
            >
              Call {primaryCallLine.display}
            </a>
            <Link
              href="/contact"
              className="px-5 py-2.5 bg-slate-ink text-white text-sm font-semibold rounded-sm hover:bg-navy-band transition-colors"
            >
              Request an Estimate
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
