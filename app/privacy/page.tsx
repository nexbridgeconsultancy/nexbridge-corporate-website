import type { Metadata } from "next";
import Link from "next/link";

export const metadata:Metadata={alternates:{canonical:"/privacy"},title:"Privacy Notice",description:"How Nexbridge handles information submitted through business enquiries."};
export default function Privacy(){return <div className="v5-privacy">
<section className="v5-inner-hero"><div className="wrap"><div className="v5-eyebrow">PRIVACY / NEXBRIDGE</div><h1>Privacy notice</h1><p className="lead">Information about enquiries sent to Nexbridge.</p><p className="nb-polish-updated">Last updated: 18 December 2026</p></div></section>
<section className="v5-section v5-reading"><div className="wrap" style={{maxWidth:850}}>
<h2>Information you choose to share</h2><p>When you contact us by email, phone or WhatsApp, you may provide your name, organisation, email address, phone number and details about your enquiry. Please avoid sending sensitive personal information unless necessary and appropriate arrangements have been agreed.</p>
<h2>How we use enquiry information</h2><p>We use enquiry information to understand your request, respond and discuss relevant consulting services. Business correspondence may be retained for operational and record-keeping purposes.</p>
<h2>Service providers</h2><p>Our website hosting, email and messaging providers may process technical or correspondence information as needed to deliver their services. Some website photographs are hosted externally. Our enquiry form prepares a message and opens it in WhatsApp or your email application. Nexbridge receives it when you choose to send it. The selected service handles the message according to its own privacy practices.</p>
<h2>AI-related enquiries</h2><p>Please do not send confidential datasets, credentials or sensitive personal information in an initial AI consulting enquiry. Any proposed use of client information in AI tools should be assessed separately and agreed before processing, including applicable privacy, security and provider requirements.</p><h2>Questions and requests</h2><p>For questions about information you have shared, or to request correction or deletion where applicable, email <a href="mailto:info@nexbridgeconsultancy.com">info@nexbridgeconsultancy.com</a>.</p>
<h2>Changes to this notice</h2><p>We may update this notice as our website, services or information-handling practices change.</p><p><Link href="/contact">Contact Nexbridge</Link></p>
</div></section></div>}
