import Link from "next/link";
import { Building2, FileText, ShieldCheck } from "lucide-react";
import { COMPANY_PROFILE, CREDENTIAL_LETTERS } from "@/.github/data/projects";

const standards = [
  {
    code: "STD-01",
    title: "Site-Verified Measurement",
    detail:
      "Every window, curtain wall, partition, and blind package is fabricated strictly from on-site laser and tape dimensions.",
  },
  {
    code: "STD-02",
    title: "Heavy-Gauge Profiles & Hardware",
    detail:
      "We specify powder-coated architectural aluminium sections, uPVC profiles, EPDM weather gaskets, and durable multi-point locks.",
  },
  {
    code: "STD-03",
    title: "Clean Finishing & Weather-Sealing",
    detail:
      "Neat mitre joints, uniform silicone perimeter sealing, and protective masking kept on profiles through handover.",
  },
];

export default function AboutPage() {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-surface border-b border-aluminium">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-steel-accent mb-3">
            About the Company
          </p>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-ink max-w-3xl mb-5">
            {COMPANY_PROFILE.name}
          </h1>
          <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl">
            Registered in Nigeria ({COMPANY_PROFILE.rcNumber}) and headquartered
            at {COMPANY_PROFILE.address.formatted}. We partner with architects,
            main contractors, developers, institutions, and homeowners.
          </p>
        </div>
      </section>

      {/* Corporate Snapshot Strip */}
      <section className="bg-concrete border-b border-aluminium">
        <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {COMPANY_PROFILE.metrics.map((metric) => (
            <div key={metric.label}>
              <p className="text-[11px] uppercase tracking-wider text-slate-500 mb-1">
                {metric.label}
              </p>
              <p className="text-sm font-semibold text-slate-ink tabular-nums">
                {metric.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Fabrication Standards Ledger */}
      <section className="bg-alabaster py-20 border-b border-aluminium">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-steel-accent mb-2">
            Workmanship & Quality
          </p>
          <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-ink mb-10">
            How we approach every installation
          </h2>
          <div className="border-t border-aluminium">
            {standards.map((item) => (
              <div
                key={item.code}
                className="py-7 border-b border-aluminium grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <span className="md:col-span-2 text-xs font-semibold tracking-wider text-slate-500 tabular-nums">
                  {item.code}
                </span>
                <h3 className="md:col-span-4 text-lg font-semibold text-slate-ink">
                  {item.title}
                </h3>
                <p className="md:col-span-6 text-sm text-slate-600 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Credentials & Redacted Recommendation Letters */}
      <section className="bg-surface py-16 border-b border-aluminium">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-2 text-steel-accent text-xs font-semibold uppercase tracking-[0.18em] mb-2">
            <ShieldCheck className="h-4 w-4" />
            <span>Credentials & Recommendation Letters</span>
          </div>
          <blockquote className="text-sm text-slate-700 border-l-2 border-steel-accent pl-4 mb-6 max-w-2xl">
            “Consistent site execution, timely completion, and dependable
            finishing across institutional glazing scopes.”
          </blockquote>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {CREDENTIAL_LETTERS.map((doc) => (
              <article
                key={doc.id}
                className="border border-aluminium bg-alabaster rounded-sm p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-1">
                    {doc.issuer}
                  </p>
                  <h3 className="text-base font-semibold text-slate-ink mb-2">
                    {doc.title}
                  </h3>
                  <p className="text-xs text-slate-600">{doc.note}</p>
                </div>
                <div className="text-[11px] text-slate-500 space-y-1 break-all">
                  <p>Image: {doc.image}</p>
                  <p className="inline-flex items-center gap-1">
                    <FileText className="h-3.5 w-3.5 shrink-0" />
                    <span>PDF slot: {doc.pdf}</span>
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CSR & CTA */}
      <section className="bg-alabaster py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-steel-accent text-xs font-semibold uppercase tracking-[0.18em] mb-2">
              <Building2 className="h-4 w-4" />
              <span>{COMPANY_PROFILE.csr.title}</span>
            </div>
            <p className="text-sm text-slate-600 leading-relaxed">
              {COMPANY_PROFILE.csr.summary}
            </p>
          </div>
          <Link
            href="/contact"
            className="px-6 py-2.5 bg-steel-accent text-white text-sm font-semibold rounded-sm hover:bg-steel-hover transition-colors shrink-0"
          >
            Contact Project Desk
          </Link>
        </div>
      </section>
    </div>
  );
}
