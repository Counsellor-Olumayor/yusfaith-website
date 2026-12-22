import Link from "next/link";
import { PROJECT_STORIES } from "../../.github/data/projects";

const serviceSystems = [
  {
    code: "SYS-01",
    name: "Curtain Walls & Structural Glazing",
    spec: "Commercial facades, spider glazing, stick/unitized curtain wall systems",
    idealFor: "Office complexes, banks, plazas, showrooms",
  },
  {
    code: "SYS-02",
    name: "Casement & Sliding Windows",
    spec: "Heavy-gauge powder-coated aluminium, tinted/reflective/clear glass",
    idealFor: "Residential estates, apartments, schools, hospitals",
  },
  {
    code: "SYS-03",
    name: "Office Partitions & Frameless Doors",
    spec: "Tempered glass partitions, acoustic framing, floor-spring swing doors",
    idealFor: "Corporate offices, clinics, boardrooms, retail spaces",
  },
  {
    code: "SYS-04",
    name: "Glass Balustrades & Handrails",
    spec: "Toughened laminated glass paired with stainless steel or aluminium rails",
    idealFor: "Staircases, balconies, mezzanines, terraces",
  },
  {
    code: "SYS-05",
    name: "Shower Enclosures & Cubicles",
    spec: "Custom-measured toughened glass enclosures with water-tight seals",
    idealFor: "Hotels, modern residences, executive bathrooms",
  },
];

const stories = Array.isArray(PROJECT_STORIES) ? PROJECT_STORIES : [];

export default function ServicesPage() {
  return (
    <div>
      {/* Header */}
      <section className="bg-surface border-b border-aluminium">
        <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-steel-accent mb-3">
            Services & Project Archive
          </p>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-ink max-w-3xl mb-4">
            Architectural systems engineered for durability and clean lines.
          </h1>
          <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
            Core fabrication specifications and verified site installations
            delivered by Yusfaith Aluminium across Lagos, Ogun, Oyo, Lokoja, and
            nationwide.
          </p>
        </div>
      </section>

      {/* Services Specification Table */}
      <section className="bg-alabaster py-16 border-b border-aluminium">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-xl font-bold text-slate-ink mb-6">
            System Specifications
          </h2>

          <div className="border-t border-aluminium">
            {serviceSystems.map((sys) => (
              <div
                key={sys.code}
                className="py-6 border-b border-aluminium grid grid-cols-1 md:grid-cols-12 gap-4 items-baseline"
              >
                <span className="md:col-span-2 text-xs font-semibold text-slate-500 tabular-nums">
                  {sys.code}
                </span>
                <h3 className="md:col-span-4 text-base font-semibold text-slate-ink">
                  {sys.name}
                </h3>
                <p className="md:col-span-3 text-sm text-slate-600">
                  {sys.spec}
                </p>
                <p className="md:col-span-3 text-xs text-slate-500 md:text-right">
                  {sys.idealFor}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Gallery Plates */}
      <section className="bg-surface py-16 border-b border-aluminium">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-steel-accent mb-2">
                Selected Works
              </p>
              <h2 className="text-2xl font-bold text-slate-ink">
                Project Gallery ({stories.length})
              </h2>
            </div>
            <p className="text-xs text-slate-500">
              Verified plates from{" "}
              <code className="bg-concrete px-1.5 py-0.5 border border-aluminium rounded-sm">
                public/images/projects/
              </code>
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {stories.map((project, idx) => (
              <article
                key={project.id || project.image || idx}
                className="border border-aluminium rounded-md overflow-hidden bg-alabaster flex flex-col"
              >
                <div className="aspect-[4/3] bg-concrete overflow-hidden">
                  {project.image ? (
                    <img
                      src={project.image}
                      alt={project.alt || project.title || "Yusfaith Aluminium project"}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center p-4 text-center">
                      <span className="text-xs uppercase tracking-widest text-slate-400">
                        Plate Pending
                      </span>
                    </div>
                  )}
                </div>

                <div className="p-4 border-t border-aluminium flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="flex items-baseline justify-between gap-2 mb-1">
                      <h3 className="text-sm font-semibold text-slate-ink">
                        {project.title || "Architectural Installation"}
                      </h3>
                      {project.location && (
                        <span className="text-xs text-slate-500 shrink-0">
                          {project.location}
                        </span>
                      )}
                    </div>
                    {project.summary && (
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {project.summary}
                      </p>
                    )}
                  </div>

                  {Array.isArray(project.scope) && project.scope.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.scope.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] px-2 py-0.5 bg-surface border border-aluminium rounded-sm text-slate-600"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-alabaster py-14">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <p className="text-sm text-slate-700 font-medium">
            Have architectural drawings or a bill of quantities ready for
            pricing?
          </p>
          <Link
            href="/contact"
            className="px-6 py-2.5 bg-slate-ink text-white text-sm font-semibold rounded-sm hover:bg-navy-band transition-colors"
          >
            Request a Quote
          </Link>
        </div>
      </section>
    </div>
  );
}
