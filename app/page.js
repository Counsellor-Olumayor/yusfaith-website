import Link from "next/link";

const coreSystems = [
  {
    code: "SYS-01",
    title: "Curtain Walls & Structural Glazing",
    detail:
      "Commercial facade engineering, thermal-resistant frames, and weather-sealed glass envelopes built for Nigerian wind loads.",
  },
  {
    code: "SYS-02",
    title: "Casement & Sliding Window Systems",
    detail:
      "Heavy-gauge powder-coated aluminium profiles with precision mitre joints, EPDM gaskets, and smooth multi-point locking hardware.",
  },
  {
    code: "SYS-03",
    title: "Office Partitions & Frameless Doors",
    detail:
      "Acoustic-grade tempered glass partitions, swing/sliding doors, and clean corporate interiors tailored to floor layouts.",
  },
  {
    code: "SYS-04",
    title: "Balustrades & Shower Enclosures",
    detail:
      "Custom stainless-and-glass handrails alongside toughened frameless shower cubicles fabricated to exact site dimensions.",
  },
];

export default function HomePage() {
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
              Ogun, Oyo, Lokoja, and nationwide—we deliver accurate site
              measurement, heavy-gauge profiles, and neat finishing.
            </p>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://wa.me/2348168214995?text=Hello%20Yusfaith%20Aluminium%2C%20I%20would%20like%20to%20schedule%20a%20site%20measurement."
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-3 bg-steel-accent text-white text-sm font-semibold rounded-sm hover:bg-steel-hover transition-colors"
              >
                WhatsApp Project Desk
              </a>
              <Link
                href="/services"
                className="px-6 py-3 bg-surface border border-aluminium text-slate-ink text-sm font-semibold rounded-sm hover:border-slate-400 transition-colors"
              >
                View Systems & Projects
              </Link>
            </div>
          </div>

          {/* Framed Photo Slot (Will receive curated Hero plate) */}
          <div className="lg:col-span-5">
            <div className="aspect-[4/3] bg-concrete border border-aluminium rounded-md flex flex-col items-center justify-center p-6 text-center">
              <p className="text-xs uppercase tracking-widest text-slate-500 mb-2">
                Featured Installation Plate
              </p>
              <p className="text-sm text-slate-600 max-w-xs">
                Drop your selected hero project photo into{" "}
                <code className="text-xs bg-surface px-1.5 py-0.5 border border-aluminium rounded-sm">
                  public/images/projects/
                </code>{" "}
                to display here.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Hairline-Ruled Specification Strip */}
      <section className="bg-concrete border-b border-aluminium">
        <div className="max-w-7xl mx-auto px-6 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6 divide-y sm:divide-y-0 sm:divide-x divide-aluminium">
          <div className="pt-2 sm:pt-0 sm:pr-4">
            <p className="text-[11px] uppercase tracking-wider text-slate-500 mb-1">
              Registration
            </p>
            <p className="text-sm font-semibold text-slate-ink tabular-nums">
              RC: 890749
            </p>
          </div>
          <div className="pt-4 sm:pt-0 sm:px-6">
            <p className="text-[11px] uppercase tracking-wider text-slate-500 mb-1">
              Project Coverage
            </p>
            <p className="text-sm font-semibold text-slate-ink">
              Lagos, Ogun, Oyo, Lokoja & Nationwide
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
          <div className="pt-4 sm:pt-0 sm:pl-6">
            <p className="text-[11px] uppercase tracking-wider text-slate-500 mb-1">
              Direct Line
            </p>
            <p className="text-sm font-semibold text-slate-ink tabular-nums">
              0803 391 6991
            </p>
          </div>
        </div>
      </section>

      {/* Core Systems (Editorial Ledger Layout, Not Icon Cards) */}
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
              className="text-sm font-semibold text-steel-accent hover:underline underline-offset-4"
            >
              Explore full specifications →
            </Link>
          </div>

          <div className="border-t border-aluminium">
            {coreSystems.map((item) => (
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

      {/* Bottom Technical CTA Strip */}
      <section className="bg-surface py-16">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-bold text-slate-ink mb-2">
              Need a site measurement or bill of quantities?
            </h2>
            <p className="text-sm text-slate-600">
              Send your architectural drawings or dimensions to our project desk
              for a direct fabrication estimate.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="tel:+2348168214995"
              className="px-5 py-2.5 border border-aluminium text-slate-ink text-sm font-semibold rounded-sm hover:border-slate-400 transition-colors tabular-nums"
            >
              Call 0803 391 6991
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
