import type {Metadata} from "next";
import Link from "next/link";
import {Mail,Phone,MessageCircle,MapPin} from "lucide-react";
import EnquiryBrief from "../components/EnquiryBrief";
import CopyEmail from "../components/CopyEmail";
import {PageHero} from "../components/SiteElements";
export const metadata:Metadata={title:"Contact Nexbridge",description:"Contact Nexbridge in Singapore for customised business software, HRMS, CRM, API integration, AI and consulting.",alternates:{canonical:"/contact"}};
export default function Contact(){return <><PageHero label="Contact" title="Contact Nexbridge" lead="Speak to our Singapore team about workforce, management and technology needs."/><section className="v5-section"><div className="wrap v5-contact-grid"><div className="v5-contact-card"><h2>Get in touch</h2><div><Mail size={22}/><section><h3>Email</h3><a href="mailto:info@nexbridgeconsultancy.com">info@nexbridgeconsultancy.com</a><CopyEmail/></section></div><div><Phone size={22}/><section><h3>Phone</h3><a href="tel:+6589407056">+65 8940 7056</a></section></div><div><MessageCircle size={22}/><section><h3>WhatsApp</h3><a href="https://wa.me/6589407056">+65 8940 7056</a></section></div><div><MapPin size={22}/><section><h3>Business address</h3><p>Nexbridge Management Consulting Pte. Ltd.<br/>Bugis Junction<br/>230 Victoria Street<br/>#15-01 Bugis Junction Towers<br/>Singapore 188024</p></section></div></div><div id="enquiry"><EnquiryBrief/></div></div><div className="wrap v5-privacy-link"><Link href="/privacy">Read our privacy notice</Link></div></section></>}
