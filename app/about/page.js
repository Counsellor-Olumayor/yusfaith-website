import Link from "next/link";
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  FileText,
  Layers,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { COMPANY_PROFILE, CREDENTIAL_LETTERS } from "@/.github/data/projects";
import ArchiveDossierBanner from "@/components/ArchiveDossierBanner";

const standards = [
  {
    code: "STD-01",
    title: "Site-Verified Measurement",
    spec: "Laser & tape survey before fabrication",
    detail:
      "Every window, curtain wall, partition, and blind package is fabricated strictly from on-site laser and tape dimensions so site tolerances are resolved before extrusion cutting.",
  },
  {
    code: "STD-02",
    title: "Heavy-Gauge Profiles & Hardware",
    spec: "Architectural alloy, uPVC & EPDM seals",
    detail:
      "We specify powder-coated architectural aluminium sections, uPVC profiles, EPDM weather gaskets, and durable multi-point locks engineered for coastal humidity and high-traffic use.",
  },
  {
    code: "STD-03",
    title: "Clean Finishing & Weather-Sealing",
    spec: "Mitre precision & protected handover",
    detail:
      "Neat mitre joints, uniform silicone perimeter sealing, and protective masking kept on profiles through handover so panels arrive unscratched at inspection.",
  },
];

const metricSubtitles = {
  "YEARS EXPERIENCE": "Architectural glazing & site delivery",
  "CLIENTS SERVED": "Institutional, oil/gas & commercial",
  "CAC REGISTRATION": "Verified corporate standing in Nigeria",
  "NATIONWIDE": "Lagos, Ogun, Oyo, Lokoja & corridors",
};

const deliveryPillars = [
  {
    title: "Tender-Ready Documentation",
    copy: "Redacted completion records and verifiable scope history prepared for procurement committees and technical reviewers.",
  },
  {
    title: "Single-Point Accountability",
    copy: "Direct coordination from shop-drawing sign-off and fabrication to crane/site installation and snag sign-off.",
  },
  {
    title: "Multi-Sector Scalability",
    copy: "Capable of running parallel residential, commercial tower, campus, and industrial facility packages without quality drift.",
  },
];

export default function AboutPage() {
  const master = CREDENTIAL_LETTERS.find((doc) => doc.featured);
  const highlights = CREDENTIAL_LETTERS.filter((doc) => !doc.featured);

  return (
    <div className="bg-alabaster text-slate-ink">
      {/* Page Header */}
      <section className="relative overflow-hidden bg-surface border-b border-aluminium">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(30,64,175,0.06),transparent_55%)]"
        />
        <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-steel-accent mb-3">
              About the Company
            </p>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-slate-ink max-w-3xl mb-5 leading-[1.12]">
              {COMPANY_PROFILE.name}
            </h1>
            <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl">
              Registered in Nigeria ({COMPANY_PROFILE.rcNumber}) and headquartered
              at {COMPANY_PROFILE.address.formatted}. We partner with architects,
              main contractors, developers, institutions, and homeowners on
              precision aluminium and glazing packages.
            </p>
          </div>

          <div className="lg:col-span-4 lg:justify-self-end w-full max-w-sm border border-aluminium bg-alabaster rounded-sm p-5 shadow-xs">
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-steel-accent mb-2">
              <MapPin className="h-4 w-4 shrink-0" />
              <span>Operational Desk</span>
            </div>
            <p className="text-sm font-semibold text-slate-ink mb-1">
              RC: {COMPANY_PROFILE.rcNumber}
            </p>
            <p className="text-xs text-slate-600 leading-relaxed mb-4">
              {COMPANY_PROFILE.address.formatted}
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-steel-accent text-white text-xs font-semibold rounded-sm hover:bg-steel-hover transition-colors"
              >
                <span>Request BOQ Review</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link
                href="/services"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-aluminium bg-white text-slate-ink text-xs font-semibold rounded-sm hover:border-steel-accent/50 transition-colors"
              >
                <span>View Works</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Snapshot Strip — Scaled for B2B Authority */}
      <section className="bg-concrete border-b border-aluminium">
        <div className="max-w-7xl mx-auto px-6 py-9 md:py-11 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-aluminium">
          {COMPANY_PROFILE.metrics.map((metric, idx) => {
            const keyUpper = String(metric.label || "").toUpperCase();
            const subtitle =
              metric.detail ||
              metricSubtitles[keyUpper] ||
              "Verified B2B delivery benchmark";

            return (
              <div
                key={metric.label}
                className={
                  idx === 0
                    ? "pb-6 sm:pb-0 sm:pr-6"
                    : idx === COMPANY_PROFILE.metrics.length - 1
                      ? "pt-6 sm:pt-0 sm:pl-6 lg:pr-6"
                      : "py-6 sm:py-0 sm:px-6"
                }
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-slate-500 mb-1.5">
                  {metric.label}
                </p>
                <p className="text-2xl md:text-[30px] font-bold tracking-tight text-slate-ink tabular-nums leading-tight">
                  {metric.value}
                </p>
                <p className="mt-1.5 text-xs text-slate-600 leading-snug">
                  {subtitle}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Featured 17-Page Dossier Banner */}
      <section className="bg-alabaster py-10 border-b border-aluminium">
        <div className="max-w-7xl mx-auto px-6">
          <ArchiveDossierBanner variant="featured" />
        </div>
      </section>

      {/* Why Main Contractors & Institutions Shortlist Us */}
      <section className="bg-surface py-14 border-b border-aluminium">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-steel-accent mb-6">
            <Layers className="h-4 w-4" />
            <span>Commercial & Technical Assurance</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {deliveryPillars.map((pillar) => (
              <div
                key={pillar.title}
                className="border border-aluminium bg-alabaster rounded-sm p-6 transition-colors hover:border-steel-accent/40"
              >
                <div className="flex items-center gap-2 text-slate-ink font-semibold text-sm mb-2">
                  <CheckCircle2 className="h-4 w-4 text-steel-accent shrink-0" />
                  <span>{pillar.title}</span>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {pillar.copy}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fabrication Standards Ledger */}
      <section className="bg-alabaster py-20 border-b border-aluminium">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-steel-accent mb-2">
                Workmanship & Quality
              </p>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-ink">
                How we approach every installation
              </h2>
            </div>
            <p className="text-xs text-slate-500 max-w-sm">
              Every fabrication run follows pre-handover dimensional, gasket, and
              weather-seal checks.
            </p>
          </div>
          <div className="border-t border-aluminium">
            {standards.map((item) => (
              <div
                key={item.code}
                className="group py-7 border-b border-aluminium grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline transition-colors hover:bg-surface/60 px-2 -mx-2 rounded-sm"
              >
                <span className="md:col-span-2 text-xs font-semibold tracking-wider text-steel-accent tabular-nums">
                  {item.code}
                </span>
                <div className="md:col-span-4">
                  <h3 className="text-lg font-semibold text-slate-ink group-hover:text-steel-accent transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">{item.spec}</p>
                </div>
                <p className="md:col-span-6 text-sm text-slate-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials & Redacted Recommendation Letters */}
      <section
        id="credentials"
        className="bg-surface py-16 md:py-20 border-b border-aluminium scroll-mt-24"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-6">
            <div>
              <div className="flex items-center gap-2 text-steel-accent text-xs font-semibold uppercase tracking-[0.18em] mb-2">
                <ShieldCheck className="h-4 w-4" />
                <span>Credentials & Recommendation Letters</span>
              </div>
              <blockquote className="text-sm md:text-base text-slate-700 border-l-2 border-steel-accent pl-4 max-w-2xl">
                “Consistent site execution, timely completion, and dependable
                finishing across institutional glazing scopes.”
              </blockquote>
            </div>
            <p className="text-xs text-slate-500">
              Redacted for procurement privacy (pricing, phones & signatures).
            </p>
          </div>

          <div className="space-y-6">
            {master && (
              <article className="border border-steel-accent/35 bg-alabaster rounded-sm p-6 md:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xs transition-all hover:border-steel-accent/60">
                <div className="max-w-3xl">
                  <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.14em] text-steel-accent bg-steel-accent/10 px-2.5 py-1 rounded-sm mb-2.5">
                    Primary Verification Pack
                  </span>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                    {master.issuer}
                  </p>
                  <h3 className="text-lg md:text-xl font-semibold text-slate-ink mb-2">
                    {master.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {master.note}
                  </p>
                </div>
                <a
                  href={master.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-steel-accent text-white text-sm font-semibold rounded-sm hover:bg-steel-hover transition-colors shrink-0"
                >
                  <FileText className="h-4 w-4" />
                  <span>Open Full 17-Page PDF</span>
                  <ArrowUpRight className="h-4 w-4 opacity-90" />
                </a>
              </article>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {highlights.map((doc) => (
                <article
                  key={doc.id}
                  className="group border border-aluminium bg-alabaster rounded-sm p-6 flex flex-col justify-between gap-5 transition-all hover:-translate-y-0.5 hover:border-steel-accent/50 hover:shadow-sm"
                >
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-1.5">
                      {doc.issuer}
                    </p>
                    <h3 className="text-base font-semibold text-slate-ink mb-2 group-hover:text-steel-accent transition-colors">
                      {doc.title}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {doc.note}
                    </p>
                  </div>
                  <a
                    href={doc.pdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-steel-accent hover:text-steel-hover transition-colors pt-2 border-t border-aluminium/70"
                  >
                    <FileText className="h-3.5 w-3.5 shrink-0" />
                    <span>View in Archive PDF</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CSR & CTA */}
      <section className="bg-alabaster py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 border border-aluminium bg-surface rounded-sm p-7 md:p-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-steel-accent text-xs font-semibold uppercase tracking-[0.18em] mb-2">
              <Building2 className="h-4 w-4" />
              <span>{COMPANY_PROFILE.csr.title}</span>
            </div>
            <p className="text-sm md:text-base text-slate-600 leading-relaxed">
              {COMPANY_PROFILE.csr.summary}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="/docs/yusfaith-completion-letters-redacted.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 border border-aluminium bg-alabaster text-slate-ink text-sm font-semibold rounded-sm hover:border-steel-accent/50 transition-colors"
            >
              Download Archive
            </a>
            <Link
              href="/contact"
              className="px-6 py-2.5 bg-steel-accent text-white text-sm font-semibold rounded-sm hover:bg-steel-hover transition-colors"
            >
              Contact Project Desk
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
