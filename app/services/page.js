import Link from "next/link";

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

const galleryPlaceholders = [
    { id: "PLT-01", label: "Commercial Curtain Wall", location: "Lagos" },
    { id: "PLT-02", label: "Casement Window Installation", location: "Ogun" },
    { id: "PLT-03", label: "Frameless Office Partition", location: "Ilupeju, Lagos" },
    { id: "PLT-04", label: "Stainless & Glass Balustrade", location: "Oyo" },
    { id: "PLT-05", label: "Sliding Door System", location: "Lokoja" },
    { id: "PLT-06", label: "Custom Shower Enclosure", location: "Lagos" },
];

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
                        Below is our core fabrication catalog and project plate archive.
                        Final photographs from our recent Lagos, Ogun, Oyo, and Lokoja
                        installations are being curated for this gallery.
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

            {/* Project Gallery Plates (Ready for Real Curated Photos) */}
            <section className="bg-surface py-16 border-b border-aluminium">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
                        <div>
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-steel-accent mb-2">
                                Selected Works
                            </p>
                            <h2 className="text-2xl font-bold text-slate-ink">
                                Project Gallery
                            </h2>
                        </div>
                        <p className="text-xs text-slate-500">
                            Curated site plates • Drop approved images into{" "}
                            <code className="bg-concrete px-1.5 py-0.5 border border-aluminium rounded-sm">
                                public/images/projects/
                            </code>
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {galleryPlaceholders.map((plate) => (
                            <div
                                key={plate.id}
                                className="border border-aluminium rounded-md overflow-hidden bg-alabaster"
                            >
                                <div className="aspect-[4/3] bg-concrete flex items-center justify-center p-4 text-center">
                                    <span className="text-xs uppercase tracking-widest text-slate-400">
                                        {plate.id} • Photo Pending
                                    </span>
                                </div>
                                <div className="p-4 border-t border-aluminium flex items-center justify-between gap-2">
                                    <span className="text-sm font-semibold text-slate-ink">
                                        {plate.label}
                                    </span>
                                    <span className="text-xs text-slate-500">
                                        {plate.location}
                                    </span>
                                </div>
                            </div>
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
