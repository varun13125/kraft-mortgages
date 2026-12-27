import Link from "next/link";
import Image from "next/image";
import { BUSINESS } from "@/lib/seo/business-config";

// Brokerage licence line built from the single source of truth, e.g.
// "BCFSA #SR220230 · RECA LIC-00655428 · FSRA #12918".
const LICENCE_LINE = BUSINESS.licenses
  .map((l) => (l.licenseNumber.startsWith("LIC-") ? `${l.regulator} ${l.licenseNumber}` : `${l.regulator} #${l.licenseNumber}`))
  .join(" · ");

const FOOTER_LINKS = {
  "QUICK LINKS": [
    { label: "Live Mortgage Rates", href: "/rates" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/#services" },
    { label: "Calculators", href: "/calculators" },
    { label: "MLI Select", href: "/mli-select" },
    { label: "Blog", href: "/blog" },
  ],
  "CONTACT": [
    { label: `Surrey Office: ${BUSINESS.telephoneDisplay}`, href: `tel:${BUSINESS.telephone}` },
    { label: `24/7 AI Assistant: ${BUSINESS.secondaryPhoneDisplay}`, href: `tel:${BUSINESS.secondaryPhone}` },
    { label: "WhatsApp: +1 (604) 359-5993", href: "https://wa.me/16043595993?text=Hi%20Kraft%20Mortgages%2C%20I%27d%20like%20to%20inquire%20about%20mortgage%20rates." },
    { label: "info@kraftmortgages.ca", href: "mailto:info@kraftmortgages.ca" },
    { label: "Unit 201 - 12830 80th Ave", href: undefined },
    { label: "Surrey, BC V3W 3A8", href: undefined },
  ],
  "LEGAL & TRUST": [
    { label: "Compliance & FINTRAC Disclosures", href: "/compliance-security" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
  "LICENSED IN": [
    { label: "✓ British Columbia", href: undefined },
    { label: "✓ Alberta", href: undefined },
    { label: "✓ Ontario", href: undefined },
    // All three brokerage licences (previously only FSRA was shown).
    ...BUSINESS.licenses.map((l) => ({
      label: l.licenseNumber.startsWith("LIC-") ? `${l.regulator} ${l.licenseNumber}` : `${l.regulator} #${l.licenseNumber}`,
      href: undefined,
    })),
  ],
};

export default function Footer() {
  return (
    <footer className="bg-term-footer border-t border-term-line text-term-text-dim px-6 sm:px-8 pt-16 pb-8">
      <div className="max-w-[1400px] mx-auto grid gap-14 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr] mb-14">
        {/* Brand Column */}
        <div>
          {/* /kraft-logo-light.png does not exist in /public (broken image); use the
              dark-background logo the Navigation uses. */}
          <Image
            src="/kraft-logo-dark.png"
            alt="Kraft Mortgages Canada Inc."
            width={180}
            height={44}
            className="h-11 w-auto mb-6"
          />
          <p className="text-sm leading-relaxed max-w-[340px]">
            18+ Years Combined Experience in complex mortgage solutions across British Columbia, Alberta, and Ontario.
          </p>
        </div>

        {/* Link Columns */}
        {Object.entries(FOOTER_LINKS).map(([heading, items]) => (
          <div key={heading}>
            <div className="font-mono text-[10px] text-term-gold tracking-[0.15em] mb-4">
              {heading}
            </div>
            {items.map((item) =>
              item.href ? (
                <Link
                  key={item.label}
                  href={item.href}
                  className="block text-[13px] mb-2 text-term-text-dim hover:text-term-text transition-colors"
                >
                  {item.label}
                </Link>
              ) : (
                <div key={item.label} className="text-[13px] mb-2">
                  {item.label}
                </div>
              )
            )}
          </div>
        ))}
      </div>

      {/* Bottom Bar */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-2 pt-6 border-t border-term-line-dim font-mono text-[10px] text-term-text-mute tracking-[0.08em]">
        <span>© {new Date().getFullYear()} KRAFT MORTGAGES CANADA INC. · {LICENCE_LINE}</span>
        <span>SERVING BC · ALBERTA · ONTARIO</span>
      </div>
    </footer>
  );
}
