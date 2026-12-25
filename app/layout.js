import { Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import DirectChannelsBar from "@/components/DirectChannelsBar";
import { COMPANY_PROFILE } from "@/.github/data/projects";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
});

export const metadata = {
  metadataBase: new URL(COMPANY_PROFILE.website),
  title: {
    default: `${COMPANY_PROFILE.name} | Architectural Aluminium & Glazing`,
    template: `%s | ${COMPANY_PROFILE.shortName}`,
  },
  description:
    "Architectural aluminium fabrication, structural glazing, uPVC windows, office partitions, custom blinds, burglary proof works, and B2B co-contracting based in Ilupeju, Lagos.",
  openGraph: {
    title: COMPANY_PROFILE.name,
    description:
      "25+ years delivering architectural aluminium, glazing, partitions, blinds, and building finishing systems across Lagos, Ogun, Oyo, Osun, Lokoja, and nationwide.",
    url: COMPANY_PROFILE.website,
    siteName: COMPANY_PROFILE.shortName,
    locale: "en_NG",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  const { priorityWhatsApp, secondaryLines, email } = COMPANY_PROFILE.contacts;
  const waQuoteHref = `${priorityWhatsApp.href}?text=${encodeURIComponent(
    "Hello Yusfaith Aluminium, I would like to request a quote or site measurement."
  )}`;

  const footerChannels = [
    {
      key: "call",
      label: "Call Desk",
      href: secondaryLines?.[0]?.telHref || `tel:${priorityWhatsApp.e164}`,
      external: false,
    },
    {
      key: "whatsapp",
      label: "WhatsApp",
      href: waQuoteHref,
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

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: COMPANY_PROFILE.name,
    legalName: COMPANY_PROFILE.name,
    identifier: COMPANY_PROFILE.rcNumber,
    url: COMPANY_PROFILE.website,
    telephone: priorityWhatsApp.e164,
    email,
    address: {
      "@type": "PostalAddress",
      streetAddress: COMPANY_PROFILE.address.street,
      addressLocality: COMPANY_PROFILE.address.area,
      addressRegion: COMPANY_PROFILE.address.state,
      addressCountry: "NG",
    },
    areaServed: [
      ...COMPANY_PROFILE.locations.lagos,
      ...COMPANY_PROFILE.locations.regional,
    ],
  };

  return (
    <html lang="en" className={plusJakarta.variable}>
      <body
        suppressHydrationWarning
        className="font-sans bg-alabaster text-slate-ink antialiased min-h-screen flex flex-col"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* Header / Navigation */}
        <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur border-b border-aluminium">
          <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between gap-4">
            <Link href="/">
              <BrandMark variant="light" />
            </Link>
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-700">
              <Link href="/" className="hover:text-steel-accent transition-colors">
                Home
              </Link>
              <Link href="/about" className="hover:text-steel-accent transition-colors">
                About
              </Link>
              <Link href="/services" className="hover:text-steel-accent transition-colors">
                Services & Projects
              </Link>
              <Link href="/contact" className="hover:text-steel-accent transition-colors">
                Contact
              </Link>
            </nav>
            <a
              href={waQuoteHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-steel-accent text-white rounded-sm hover:bg-steel-hover transition-colors shrink-0"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>Request Quote</span>
            </a>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1">{children}</main>

        {/* Footer (Single Dark Architectural Band) */}
        <footer className="bg-navy-band text-slate-300 border-t border-slate-800">
          <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
            <div>
              <div className="mb-4">
                <BrandMark variant="dark" />
              </div>
              <p className="text-sm leading-relaxed text-slate-300 mb-5">
                Architectural aluminium fabrication, structural glazing, and
                building finishing systems engineered for durability across
                Lagos, Ogun, Oyo, Osun, Lokoja, and nationwide.
              </p>
              <DirectChannelsBar
                variant="compact"
                channels={footerChannels}
              />
            </div>
            <div>
              <p className="text-xs font-semibold text-white uppercase tracking-wider mb-3">
                Head Office
              </p>
              <p className="text-sm leading-relaxed text-slate-300 mb-4">
                {COMPANY_PROFILE.address.street},
                <br />
                {COMPANY_PROFILE.address.area}, {COMPANY_PROFILE.address.state},{" "}
                {COMPANY_PROFILE.address.country}.
              </p>
              <p className="text-xs font-semibold text-white uppercase tracking-wider mb-2">
                Direct Desk
              </p>
              <div className="space-y-1 text-sm tabular-nums text-slate-300">
                <p>
                  <a
                    href={priorityWhatsApp.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white underline underline-offset-4"
                  >
                    {priorityWhatsApp.display}
                  </a>{" "}
                  <span className="text-xs text-slate-400">
                    ({priorityWhatsApp.label})
                  </span>
                </p>
                {secondaryLines.map((line) => (
                  <p key={line.e164}>
                    <a href={line.telHref} className="hover:text-white">
                      {line.display}
                    </a>{" "}
                    <span className="text-xs text-slate-400">({line.label})</span>
                  </p>
                ))}
                <p className="pt-1">
                  <a
                    href={`mailto:${email}`}
                    className="hover:text-white underline underline-offset-4"
                  >
                    {email}
                  </a>
                </p>
              </div>
            </div>
            <div>
              <p className="text-xs font-semibold text-white uppercase tracking-wider mb-3">
                Navigation
              </p>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link href="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="hover:text-white transition-colors">
                    About Us
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-white transition-colors">
                    Services & Projects
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-white transition-colors">
                    Contact & Quote
                  </Link>
                </li>
                <li className="pt-2 border-t border-slate-800/80">
                  <a
                    href="/docs/yusfaith-completion-letters-redacted.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    17-Page Credentials Archive (PDF)
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800/80">
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2">
              <span className="tabular-nums">
                © 2026 {COMPANY_PROFILE.name} ({COMPANY_PROFILE.rcNumber}).
              </span>
              <span>yusfaithaluminium.com.ng</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
