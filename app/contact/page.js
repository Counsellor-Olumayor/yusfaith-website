export default function ContactPage() {
    return (
        <div>
            {/* Header */}
            <section className="bg-surface border-b border-aluminium">
                <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-steel-accent mb-3">
                        Contact & Project Desk
                    </p>
                    <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-ink max-w-2xl mb-4">
                        Request a quote or schedule a site measurement.
                    </h1>
                    <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
                        Reach our Ilupeju office directly by phone, WhatsApp, or email. We
                        respond promptly to commercial and residential enquiries across
                        Lagos, Ogun, Oyo, Lokoja, and nationwide.
                    </p>
                </div>
            </section>

            {/* Contact Details + Direct Inquiry Grid */}
            <section className="bg-alabaster py-16">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Left: Verified Direct Desk */}
                    <div className="lg:col-span-5 space-y-8">
                        <div className="border-t border-aluminium pt-5">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">
                                Head Office
                            </p>
                            <p className="text-base font-medium text-slate-ink leading-relaxed">
                                10, Coker Road, 3rd Floor by Traffic Light,
                                <br />
                                Ilupeju, Lagos, Nigeria.
                            </p>
                        </div>

                        <div className="border-t border-aluminium pt-5">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">
                                Phone & WhatsApp Desk
                            </p>
                            <p className="text-base font-semibold text-slate-ink tabular-nums mb-1">
                                <a href="tel:+2348168214995" className="hover:text-steel-accent">
                                    0803 391 6991
                                </a>{" "}
                                <span className="text-xs font-normal text-slate-500">
                                    (WhatsApp & Calls)
                                </span>
                            </p>
                            <p className="text-base font-semibold text-slate-ink tabular-nums">
                                <a href="tel:+2348023671939" className="hover:text-steel-accent">
                                    0802 367 1939
                                </a>
                            </p>
                        </div>

                        <div className="border-t border-aluminium pt-5">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">
                                Email
                            </p>
                            <a
                                href="mailto:yusfaithaluminiumltd@gmail.com"
                                className="text-base font-medium text-steel-accent hover:underline underline-offset-4"
                            >
                                yusfaithaluminiumltd@gmail.com
                            </a>
                        </div>

                        <div className="pt-2">
                            <a
                                href="https://wa.me/2348168214995?text=Hello%20Yusfaith%20Aluminium%2C%20I%20would%20like%20to%20request%20a%20quote%20or%20site%20measurement."
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center px-6 py-3 bg-steel-accent text-white text-sm font-semibold rounded-sm hover:bg-steel-hover transition-colors"
                            >
                                Chat on WhatsApp Now
                            </a>
                        </div>
                    </div>

                    {/* Right: Structured Estimate Brief (Direct Email/WhatsApp) */}
                    <div className="lg:col-span-7 bg-surface border border-aluminium rounded-md p-8">
                        <h2 className="text-xl font-bold text-slate-ink mb-2">
                            Send a Project Brief
                        </h2>
                        <p className="text-sm text-slate-600 mb-6">
                            For the fastest estimate, include your project location, system
                            type (windows, curtain wall, partitions, balustrades, or shower
                            enclosures), and approximate dimensions or drawing count.
                        </p>

                        <form
                            action="mailto:yusfaithaluminiumltd@gmail.com"
                            method="POST"
                            encType="text/plain"
                            className="space-y-5"
                        >
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                                        Full Name / Company
                                    </label>
                                    <input
                                        type="text"
                                        name="Name"
                                        required
                                        placeholder="e.g. Adebayo Construction Ltd"
                                        className="w-full px-3.5 py-2.5 text-sm border border-aluminium rounded-sm bg-alabaster focus:outline-none focus:border-steel-accent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                                        Phone / WhatsApp
                                    </label>
                                    <input
                                        type="tel"
                                        name="Phone"
                                        required
                                        placeholder="0803 000 0000"
                                        className="w-full px-3.5 py-2.5 text-sm border border-aluminium rounded-sm bg-alabaster tabular-nums focus:outline-none focus:border-steel-accent"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                                        Project Location
                                    </label>
                                    <input
                                        type="text"
                                        name="Location"
                                        placeholder="e.g. Ikeja, Lagos / Abeokuta"
                                        className="w-full px-3.5 py-2.5 text-sm border border-aluminium rounded-sm bg-alabaster focus:outline-none focus:border-steel-accent"
                                    />
                                </div>
                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                                        System Required
                                    </label>
                                    <select
                                        name="System"
                                        className="w-full px-3.5 py-2.5 text-sm border border-aluminium rounded-sm bg-alabaster focus:outline-none focus:border-steel-accent"
                                    >
                                        <option>Casement / Sliding Windows</option>
                                        <option>Curtain Wall / Structural Glazing</option>
                                        <option>Office Partitions / Frameless Doors</option>
                                        <option>Glass Balustrades & Handrails</option>
                                        <option>Shower Enclosures</option>
                                        <option>Multiple Systems / Full Building</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                                    Project Details / Scope
                                </label>
                                <textarea
                                    name="Details"
                                    rows={4}
                                    placeholder="Approximate window count, glass preference (clear, tinted, reflective), or target completion date..."
                                    className="w-full px-3.5 py-2.5 text-sm border border-aluminium rounded-sm bg-alabaster focus:outline-none focus:border-steel-accent"
                                />
                            </div>

                            <button
                                type="submit"
                                className="px-6 py-3 bg-slate-ink text-white text-sm font-semibold rounded-sm hover:bg-navy-band transition-colors"
                            >
                                Open Email with Project Brief
                            </button>
                        </form>
                    </div>
                </div>
            </section>
        </div>
    );
}
