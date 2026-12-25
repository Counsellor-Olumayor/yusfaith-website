import Link from "next/link";
import { ArrowUpRight, Download, FileText, ShieldCheck } from "lucide-react";

const PDF_HREF = "/docs/yusfaith-completion-letters-redacted.pdf";

export default function ArchiveDossierBanner({ variant = "featured" }) {
  if (variant === "compact") {
    return (
      <div className="border border-steel-accent/30 bg-surface rounded-sm px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start sm:items-center gap-3">
          <FileText className="h-5 w-5 text-steel-accent shrink-0 mt-0.5 sm:mt-0" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-steel-accent">
              Verifiable Tender Record
            </p>
            <p className="text-sm font-medium text-slate-ink">
              17-Page Redacted Completion & Recommendation Archive (pricing,
              phones & signatures masked)
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={PDF_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 bg-steel-accent text-white text-xs font-semibold rounded-sm hover:bg-steel-hover transition-colors"
          >
            <span>Open 17-Page PDF</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <Link
            href="/about#credentials"
            className="text-xs font-semibold text-slate-700 hover:text-steel-accent transition-colors"
          >
            Details
          </Link>
        </div>
      </div>
    );
  }

  if (variant === "hero") {
    return (
      <section
        aria-label="17-page credentials archive showcase"
        className="relative overflow-hidden bg-navy-band text-white border-y border-slate-800"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-steel-accent/20 blur-3xl"
        />
        <div className="relative max-w-7xl mx-auto px-6 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-sky-300 mb-3">
              <ShieldCheck className="h-4 w-4 shrink-0" />
              <span>Tender & Pre-Qualification Proof</span>
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold tracking-tight text-white leading-[1.15] mb-3">
              17-Page Redacted Completion & Recommendation Dossier
            </h2>
            <p className="text-sm md:text-base text-slate-300 leading-relaxed max-w-2xl mb-6">
              Verify institutional, commercial, and co-contracting handovers
              before requesting a BOQ. Pricing, phone numbers, and signatures are
              redacted for procurement privacy.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={PDF_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-2 px-5 py-3 bg-steel-accent text-white text-sm font-semibold rounded-sm hover:bg-steel-hover transition-colors"
              >
                <FileText className="h-4 w-4" />
                <span>Inspect 17-Page PDF</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <a
                href={PDF_HREF}
                download="yusfaith-completion-letters-redacted.pdf"
                className="inline-flex items-center gap-2 px-4 py-3 border border-slate-600 bg-slate-900/60 text-slate-100 text-sm font-medium rounded-sm hover:border-slate-400 transition-colors"
              >
                <Download className="h-4 w-4" />
                <span>Download</span>
              </a>
              <Link
                href="/about#credentials"
                className="text-xs font-semibold uppercase tracking-wider text-slate-300 hover:text-white underline underline-offset-4 px-2 py-2"
              >
                Issuer Highlights
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <a
              href={PDF_HREF}
              target="_blank"
              rel="noopener noreferrer"
              className="group block relative rounded-sm border border-slate-700/90 bg-slate-900/90 p-6 transition-all hover:-translate-y-1 hover:border-sky-400/60"
            >
              <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.16em] text-slate-400 mb-4">
                <span>RC: 890749 Archive</span>
                <span className="text-sky-300 font-semibold">PDF · 17 Pages</span>
              </div>
              <div className="space-y-2.5 border-l-2 border-sky-400/70 pl-4 mb-5">
                <p className="text-sm font-semibold text-white">
                  Consolidated Handover Letters
                </p>
                <p className="text-xs text-slate-300 leading-relaxed">
                  UNIOSUN · WAEC · CIPM · NPMCN · Industrial & Legal Scopes
                </p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-slate-800 text-xs font-semibold text-sky-300">
                <span>Opens in new viewer tab</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
            </a>
          </div>
        </div>
      </section>
    );
  }

  return (
    <aside
      aria-label="17-page credentials archive"
      className="border border-steel-accent/35 bg-surface rounded-sm p-6 md:p-8 shadow-xs"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-steel-accent mb-2">
            <ShieldCheck className="h-4 w-4 shrink-0" />
            <span>Procurement Verification Dossier</span>
          </div>
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-slate-ink mb-2">
            Inspect the Consolidated 17-Page Completion & Recommendation PDF
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed mb-4">
            Built for tender committees, architects, and main contractors who
            need third-party proof before shortlisting. Includes institutional,
            oil/gas, legal, and commercial handovers—redacted for privacy.
          </p>
          <div className="flex flex-wrap gap-2 text-[11px] font-medium text-slate-700">
            <span className="px-2.5 py-1 bg-alabaster border border-aluminium rounded-sm">
              17 Consolidated Pages
            </span>
            <span className="px-2.5 py-1 bg-alabaster border border-aluminium rounded-sm">
              UNIOSUN · WAEC · CIPM · NPMCN
            </span>
            <span className="px-2.5 py-1 bg-alabaster border border-aluminium rounded-sm">
              Direct PDF Preview & Download
            </span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0">
          <a
            href={PDF_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-steel-accent text-white text-sm font-semibold rounded-sm hover:bg-steel-hover transition-colors"
          >
            <FileText className="h-4 w-4" />
            <span>Open 17-Page PDF</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
          <a
            href={PDF_HREF}
            download="yusfaith-completion-letters-redacted.pdf"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 border border-aluminium bg-alabaster text-slate-ink text-xs font-semibold rounded-sm hover:border-steel-accent/50 transition-colors"
          >
            Download Copy for Tender File
          </a>
        </div>
      </div>
    </aside>
  );
}
