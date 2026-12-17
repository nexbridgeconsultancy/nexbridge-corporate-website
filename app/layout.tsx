import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import PremiumNavbar from "./components/PremiumNavbar";
import "./globals.css";
import "./subpage-refinements.css";
import "./v06-premium.css";
import "./v08-launch.css";
import "./v09-audit.css";
import "./v10-premium.css";
import "./v102-hero.css";
import "./nexbridge-v2.css";
import "./nexbridge-v3.css";
import "./nexbridge-v33.css";
import "./nexbridge-v4.css";
import "./nexbridge-v41.css";

const site = "https://www.nexbridgeconsultancy.com";
const description = "Singapore-based management consulting, IT advisory, AI automation and Cloud & DevOps services. Bridging Vision. Delivering Value.";
export const metadata: Metadata = {
  metadataBase: new URL(site),
  title: { default: "Nexbridge | Management, IT & AI Consulting Singapore", template: "%s | Nexbridge" },
  description,
  applicationName: "Nexbridge",
  openGraph: {
    type: "website", locale: "en_SG",
    siteName: "Nexbridge Management Consulting",
    title: "Nexbridge | Bridging Vision. Delivering Value.",
    description,
    images: [{ url: "/images/branding/nexbridge-c2.png", alt: "Nexbridge corporate logo" }]
  },
  twitter: { card: "summary", title: "Nexbridge Management Consulting", description, images: ["/images/branding/nexbridge-c2.png"] },
  robots: { index: true, follow: true }
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  const organisation = {"@context":"https://schema.org","@type":"Organization",name:"Nexbridge Management Consulting Pte. Ltd.",url:site,logo:site+"/images/branding/nexbridge-c2.png",email:"info@nexbridgeconsultancy.com",telephone:"+6589407056",address:{"@type":"PostalAddress",streetAddress:"230 Victoria Street, #15-01 Bugis Junction Towers",addressLocality:"Singapore",postalCode:"188024",addressCountry:"SG"},description};
  return <html lang="en-SG"><body><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organisation).replace(/</g,"\\u003c")}}/>
    <a className="nb-v8-skip" href="#main-content">Skip to main content</a>
    <div className="top"><div className="wrap">SINGAPORE · MANAGEMENT, AI & TECHNOLOGY CONSULTING</div></div>
    <PremiumNavbar />
    <main id="main-content" tabIndex={-1}>{children}</main>
    <footer className="footer"><div className="wrap">
      <div className="footerGrid nb22-footer-grid">
        <div><Link href="/" className="n4-footer-brand" aria-label="Nexbridge homepage"><Image src="/images/branding/nexbridge-c2.png" alt="Nexbridge" width={190} height={100}/></Link><p>Bridging Vision. Delivering Value.<br/>Business strategy, artificial intelligence and technology consulting from Singapore.</p></div>
        <nav className="nb22-footer-col" aria-label="Services"><h2>Our services</h2><Link href="/management-consulting">Management Consulting</Link><Link href="/it-consulting">IT Consulting</Link><Link href="/cloud-devops">Cloud & DevOps</Link><Link href="/ai-automation">AI & Automation</Link></nav><nav className="nb22-footer-col" aria-label="Company"><h2>Company</h2><Link href="/about">About Nexbridge</Link><Link href="/solutions">Business Solutions</Link><Link href="/industries">Industries</Link><Link href="/contact">Contact</Link><Link href="/privacy">Privacy</Link></nav><div className="nb22-footer-col"><h2>Get in touch</h2><p>Bugis Junction<br/>230 Victoria Street<br/>#15-01 Bugis Junction Towers<br/>Singapore 188024</p><a href="tel:+6589407056">Phone: +65 8940 7056</a><a href="https://wa.me/6589407056">WhatsApp: +65 8940 7056</a><a href="mailto:info@nexbridgeconsultancy.com">info@nexbridgeconsultancy.com</a><Link href="/contact">Business enquiries ↗</Link></div>
      </div>
      <div className="footnote">© {new Date().getFullYear()} Nexbridge Management Consulting Pte. Ltd. All rights reserved. · Singapore</div>
    </div></footer>
  </body></html>;
}
