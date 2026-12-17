import type { Metadata } from "next";
import Link from "next/link";
import { UsersRound, Compass, Laptop, ArrowUpRight, MessageCircle, ArrowRight, Check, Building2 } from "lucide-react";
import EnquiryBrief from "./components/EnquiryBrief";
import "./home-v52.css";

export const metadata: Metadata = { title: { absolute: "Nexbridge | Workforce, Management & Business Software Singapore" }, description: "Workforce advisory, management consulting and customised business software for Singapore companies. Discuss your business needs with Nexbridge.", alternates: { canonical: "/" }, openGraph: { url: "/" } };
const offers = [
  { Icon: UsersRound, title: "Workforce & hiring support", text: "Plan the people, skills and resources your business needs across IT and non-IT roles.", href: "/workforce", action: "Explore workforce support" },
  { Icon: Compass, title: "Management consulting", text: "Improve operations, workforce planning and business processes with practical advice.", href: "/management-consulting", action: "Explore management advisory" },
  { Icon: Laptop, title: "Business software & AI", text: "Customised HRMS, CRM, websites, APIs and smart automation that fit your business.", href: "/solutions", action: "Explore software & AI" },
];
const steps = [
  ["Share your needs", "Tell us about your business and workforce goals."],
  ["Define the requirements", "Clarify roles, skills, capacity and priorities."],
  ["Agree the next step", "Plan operational support or consult an appropriately licensed employment agency for placement."],
  ["Support your operations", "Discuss onboarding, training and workforce processes."],
];
const sectors = ["Technology", "Construction", "Logistics", "Hospitality", "Professional services"];

export default function Home() {
  return <div className="h52">
    <section className="h52-hero">
      <div className="wrap h52-hero-inner">
        <span className="h52-location"><Building2 size={17}/> Singapore · Business consulting</span>
        <h1>Hire the right people.<br/><em>Run your business better.</em></h1>
        <p>Workforce advisory, management consulting and business software for Singapore companies.</p>
        <div className="h52-actions"><Link className="v5-btn v5-btn-light" href="/workforce">Discuss workforce needs <ArrowRight size={18}/></Link><a className="h52-wa" href="https://wa.me/6589407056"><MessageCircle size={19}/> Talk to us on WhatsApp</a></div>
      </div>
    </section>
    <section className="h52-section h52-intro" aria-labelledby="about-home">
      <div className="wrap h52-intro-row">
        <div className="h52-intro-copy"><h2 id="about-home">About us</h2><p>Nexbridge is a Singapore-based consultancy connecting people, business processes and technology. We help organisations plan their workforce, improve day-to-day operations and adopt tools that work for them.</p><Link className="h52-link" href="/about">Get to know Nexbridge <ArrowUpRight size={17}/></Link></div>
        <div className="h52-intro-photo" role="img" aria-label="Modern collaborative office environment"/>
      </div>
    </section>
    <section className="h52-section h52-offers" aria-labelledby="our-services">
      <div className="wrap"><h2 id="our-services">People. Strategy. <em>Technology.</em></h2><div className="h52-offer-grid">
        {offers.map(({Icon,title,text,href,action})=><article className="h52-offer" key={href}><div className="h52-offer-icon"><Icon size={34} strokeWidth={1.55}/></div><h3>{title}</h3><p>{text}</p><Link href={href} className="h52-link">{action} <ArrowUpRight size={17}/></Link></article>)}
      </div></div>
    </section>
    <section className="h52-section h52-process" aria-labelledby="process-home">
      <div className="wrap"><h2 id="process-home">From workforce needs to practical action.</h2><ol className="h52-steps">{steps.map(([title,detail],i)=><li key={title}><span aria-hidden="true">{i+1}</span><h3>{title}</h3><p>{detail}</p></li>)}</ol><p className="h52-note">Recruitment, matching and placement are regulated employment agency activities and are not performed by Nexbridge. Where required, clients should engage an appropriately licensed provider directly.</p></div>
    </section>
    <section className="h52-sector" aria-labelledby="sector-home"><div className="wrap h52-sector-row"><div><h2 id="sector-home">Industries we focus on</h2><div className="h52-chips">{sectors.map(x=><span key={x}>{x}</span>)}</div></div><Link className="h52-link" href="/industries">Explore industries <ArrowUpRight size={16}/></Link></div></section>
    <section className="h52-section h52-why-section" aria-labelledby="why-home"><div className="wrap h52-why"><h2 id="why-home">Why Nexbridge</h2><ul>{["Singapore-based and easy to reach","Practical advice tailored to your business","Clear scope before work begins"].map(x=><li key={x}><Check size={19}/>{x}</li>)}</ul></div></section>
    <section className="h52-section h52-contact" id="enquiry"><div className="wrap h52-contact-grid"><div><h2>Tell us what your business needs.</h2><p>Start a conversation with our Singapore team.</p><a href="https://wa.me/6589407056" className="h52-wa"><MessageCircle size={20}/> +65 8940 7056</a></div><EnquiryBrief compact/></div></section>
  </div>;
}
