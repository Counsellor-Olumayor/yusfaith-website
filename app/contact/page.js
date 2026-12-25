import { COMPANY_PROFILE } from "@/.github/data/projects";
import InquiryForm from "@/components/InquiryForm";
import DirectChannelsBar from "@/components/DirectChannelsBar";
import ArchiveDossierBanner from "@/components/ArchiveDossierBanner";

export default function ContactPage() {
    const { priorityWhatsApp, secondaryLines, email } = COMPANY_PROFILE.contacts;
    const waHref = `${priorityWhatsApp.href}?text=${encodeURIComponent(
        "Hello Yusfaith Aluminium, I would like to request a quote or site measurement."
    )}`;

    const contactChannels = [
        {
            key: "call",
            label: "Call Desk",
            href: secondaryLines?.[0]?.telHref || `tel:${priorityWhatsApp.e164}`,
            external: false,
        },
        {
            key: "whatsapp",
            label: "WhatsApp",
            href: waHref,
            external: true,
        },
        {
            key: "email",
            label: "Email",
            href: `mailto:${email}?subject=${encodeURIComponent(
                "Project Inquiry — Yusfaith Aluminium"
            )}`,
            external: false,
        },
        {
            key: "website",
            label: "Portal",
            href: COMPANY_PROFILE.website,
            external: true,
        },
    ];

    return (
        <div>
            {/* Header */}
            <section className="bg-surface border-b border-aluminium">
                <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-steel-accent mb-3">
                        Contact & Project Desk
                    </p>
                    <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-ink max-w-2xl mb-4">
                        Request a quote, BOQ pricing, or site measurement.
                    </h1>
                    <p className="text-base text-slate-600 max-w-2xl leading-relaxed">
                        Reach our Ilupeju office directly by WhatsApp, phone, or structured
                        brief. We support commercial, institutional, co-contracting, and
                        residential enquiries across Lagos, Ogun, Oyo, Osun, Lokoja, and
                        nationwide.
                    </p>
                </div>
            </section>

            {/* Contact Details + Structured Inquiry Grid */}
            <section className="bg-alabaster py-16 border-b border-aluminium">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Left: Verified Direct Desk */}
                    <div className="lg:col-span-5 space-y-8">
                        <div className="border-t border-aluminium pt-5">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">
                                Head Office ({COMPANY_PROFILE.rcNumber})
                            </p>
                            <p className="text-base font-medium text-slate-ink leading-relaxed">
                                {COMPANY_PROFILE.address.street},
                                <br />
                                {COMPANY_PROFILE.address.area}, {COMPANY_PROFILE.address.state},{" "}
                                {COMPANY_PROFILE.address.country}.
                            </p>
                        </div>

                        <div className="border-t border-aluminium pt-5">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">
                                Phone & WhatsApp Desk
                            </p>
                            <p className="text-base font-semibold text-slate-ink tabular-nums mb-2">
                                <a
                                    href={waHref}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:text-steel-accent underline underline-offset-4"
                                >
                                    {priorityWhatsApp.display}
                                </a>{" "}
                                <span className="text-xs font-normal text-slate-500">
                                    ({priorityWhatsApp.label})
                                </span>
                            </p>
                            <div className="space-y-1">
                                {secondaryLines.map((line) => (
                                    <p
                                        key={line.e164}
                                        className="text-sm font-medium text-slate-ink tabular-nums"
                                    >
                                        <a href={line.telHref} className="hover:text-steel-accent">
                                            {line.display}
                                        </a>{" "}
                                        <span className="text-xs font-normal text-slate-500">
                                            ({line.label})
                                        </span>
                                    </p>
                                ))}
                            </div>
                        </div>

                        <div className="border-t border-aluminium pt-5">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-2">
                                Email
                            </p>
                            <a
                                href={`mailto:${email}`}
                                className="text-base font-medium text-steel-accent hover:underline underline-offset-4"
                            >
                                {email}
                            </a>
                        </div>

                        <div className="border-t border-aluminium pt-5">
                            <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-500 mb-3">
                                Direct Channels
                            </p>
                            <DirectChannelsBar
                                variant="compact"
                                channels={contactChannels}
                            />
                        </div>

                        <div className="pt-1">
                            <a
                                href={waHref}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center justify-center px-6 py-3 bg-steel-accent text-white text-sm font-semibold rounded-sm hover:bg-steel-hover transition-colors"
                            >
                                Chat on WhatsApp Now ({priorityWhatsApp.display})
                            </a>
                        </div>
                    </div>

                    {/* Right: Structured Estimate, BOQ & Feedback Brief */}
                    <div className="lg:col-span-7 bg-surface border border-aluminium rounded-md p-8">
                        <h2 className="text-xl font-bold text-slate-ink mb-2">
                            Send a Project Brief or Feedback
                        </h2>
                        <p className="text-sm text-slate-600 mb-6">
                            Submit a BOQ/co-contracting brief, quote request, or client
                            feedback below. For fastest turnaround, you can also send your
                            prefilled brief directly to our WhatsApp desk.
                        </p>
                        <InquiryForm />
                    </div>
                </div>
            </section>

            {/* Procurement Verification Dossier */}
            <section className="bg-surface py-12">
                <div className="max-w-7xl mx-auto px-6">
                    <ArchiveDossierBanner variant="compact" />
                </div>
            </section>
        </div>
    );
}
