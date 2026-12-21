import Link from "next/link";

const standards = [
  {
    code: "STD-01",
    title: "Site-Verified Measurement",
    detail:
      "Every window, curtain wall, and partition is fabricated strictly from on-site laser and tape dimensions—never guessed from unverified drawings.",
  },
  {
    code: "STD-02",
    title: "Heavy-Gauge Profiles & Hardware",
    detail:
      "We specify powder-coated architectural aluminium sections, EPDM weather gaskets, and durable multi-point locking mechanisms suited for Nigerian weather.",
  },
  {
    code: "STD-03",
    title: "Clean Finishing & Weather-Sealing",
    detail:
      "Neat mitre joints, uniform silicone perimeter sealing, and protective masking kept on profiles through handover to prevent mortar or paint stains.",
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
            Yusfaith Aluminium & Company Nigeria Limited
          </h1>
          <p className="text-base md:text-lg text-slate-600 leading-relaxed max-w-2xl">
            Registered in Nigeria ({" "}
            <span className="font-semibold text-slate-ink tabular-nums">
              RC: 890749
            </span>{" "}
            ) and headquartered in Ilupeju, Lagos, we partner with architects,
            developers, facility managers, and homeowners to fabricate and
            install durable aluminium and glass building envelopes.
          </p>
        </div>
      </section>

      {/* Corporate Snapshot Strip */}
      <section className="bg-concrete border-b border-aluminium">
        <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-aluminium">
          <div className="pt-2 sm:pt-0 sm:pr-4">
            <p className="text-[11px] uppercase tracking-wider text-slate-500 mb-1">
              CAC Registration
            </p>
            <p className="text-sm font-semibold text-slate-ink tabular-nums">
              RC: 890749
            </p>
          </div>
          <div className="pt-4 sm:pt-0 sm:px-6">
            <p className="text-[11px] uppercase tracking-wider text-slate-500 mb-1">
              Head Office
            </p>
            <p className="text-sm font-semibold text-slate-ink">
              10, Coker Road, Ilupeju
            </p>
          </div>
          <div className="pt-4 sm:pt-0 sm:px-6">
            <p className="text-[11px] uppercase tracking-wider text-slate-500 mb-1">
              Operational Footprint
            </p>
            <p className="text-sm font-semibold text-slate-ink">
              Lagos, Ogun, Oyo, Lokoja
            </p>
          </div>
          <div className="pt-4 sm:pt-0 sm:pl-6">
            <p className="text-[11px] uppercase tracking-wider text-slate-500 mb-1">
              Deployment Scope
            </p>
            <p className="text-sm font-semibold text-slate-ink">
              Nationwide Projects
            </p>
          </div>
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

      {/* CTA */}
      <section className="bg-surface py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-xl font-bold text-slate-ink mb-1">
              Ready to discuss your next project?
            </h2>
            <p className="text-sm text-slate-600">
              Speak directly with our project desk in Ilupeju for estimates or
              site inspection.
            </p>
          </div>
          <Link
            href="/contact"
            className="px-6 py-2.5 bg-steel-accent text-white text-sm font-semibold rounded-sm hover:bg-steel-hover transition-colors"
          >
            Contact Project Desk
          </Link>
        </div>
      </section>
    </div>
  );
}
