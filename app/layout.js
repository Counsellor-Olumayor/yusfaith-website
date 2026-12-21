import { Plus_Jakarta_Sans } from "next/font/google";
import Link from "next/link";
import BrandMark from "../components/BrandMark";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
});

export const metadata = {
  title: "Yusfaith Aluminium & Company Nigeria Limited",
  description:
    "Architectural aluminium, structural glazing, and building finishing contractor based in Ilupeju, Lagos. Serving Lagos, Ogun, Oyo, Lokoja, and nationwide.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={plusJakarta.variable}>
      <body
        suppressHydrationWarning
        className="font-sans bg-alabaster text-slate-ink antialiased min-h-screen flex flex-col"
      >
        {/* Header / Navigation */}
        <header className="sticky top-0 z-50 bg-surface/95 backdrop-blur border-b border-aluminium">
          <div className="max-w-7xl mx-auto px-6 h-18 flex items-center justify-between">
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
              href="https://wa.me/2348168214995?text=Hello%20Yusfaith%20Aluminium%2C%20I%20would%20like%20to%20request%20a%20quote%20or%20site%20measurement."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold uppercase tracking-wider bg-steel-accent text-white rounded-sm hover:bg-steel-hover transition-colors"
            >
              Request Quote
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
              <p className="text-sm leading-relaxed text-slate-300">
                Architectural aluminium fabrication, structural glazing, and
                building finishing systems engineered for durability across
                Lagos, Ogun, Oyo, Lokoja, and nationwide.
              </p>
            </div>

            <div>
              <p className="text-xs font-semibold text-white uppercase tracking-wider mb-3">
                Head Office
              </p>
              <p className="text-sm leading-relaxed text-slate-300 mb-4">
                10, Coker Road, 3rd Floor by Traffic Light,
                <br />
                Ilupeju, Lagos, Nigeria.
              </p>
              <p className="text-xs font-semibold text-white uppercase tracking-wider mb-2">
                Direct Desk
              </p>
              <p className="text-sm tabular-nums text-slate-300">
                0816 821 4995 (Primary WhatsApp)
                <br />
                0803 391 6991 (WhatsApp & Calls)
                <br />
                0802 367 1939
                <br />
                <a
                  href="mailto:yusfaithaluminiumltd@gmail.com"
                  className="hover:text-white underline underline-offset-4"
                >
                  yusfaithaluminiumltd@gmail.com
                </a>
              </p>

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
              </ul>
            </div>
          </div>

          <div className="border-t border-slate-800/80">
            <div className="max-w-7xl mx-auto px-6 py-4 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 gap-2">
              <span className="tabular-nums">
                © 2026 Yusfaith Aluminium & Company Nigeria Limited (RC: 890749).
              </span>
              <span>yusfaithaluminium.com.ng</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
