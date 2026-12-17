import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, Building2, Check, BrainCircuit, HardHat, Laptop,
  MessageCircle, Phone, Mail, Truck, Hotel, BriefcaseBusiness, UsersRound,
} from "lucide-react";
import EnquiryBrief from "./components/EnquiryBrief";
import "./home-v53.css";

export const metadata: Metadata = {
  title: { absolute: "Nexbridge | Management Consulting, Business Software & AI Singapore" },
  description: "Management consulting, workforce planning, customised business software, AI and technology advisory for Singapore companies.",
  alternates: { canonical: "/" }, openGraph: { url: "/" },
};
const stages = [
  ["Understand", "Tell us about your requirements and business priorities."],
  ["Plan", "Identify the resources, processes and technology you need."],
  ["Agree", "Agree the scope, deliverables and next steps."],
  ["Support", "Support implementation, training and day-to-day workflows."],
];
const sectors = [
  { name: "Technology", Icon: Laptop },
  { name: "Construction", Icon: HardHat },
  { name: "Logistics", Icon: Truck },
  { name: "Hospitality", Icon: Hotel },
  { name: "Professional services", Icon: BriefcaseBusiness },
];
const principles = [
  ["Local and accessible", "Speak directly with our Singapore team."],
  ["Built around your needs", "Start with the business problem, not a predetermined product."],
  ["Clarity from the start", "Agree the scope and terms before work begins."],
];

export default function Home() {
  return <div className="h53">
    <section className="h53-hero">
      <div className="wrap h53-hero-inner">
        <span className="h53-location"><Building2 size={16}/> Singapore · Business consulting</span>
        <h1>Hire the right people.<br/><em>Run your business better.</em></h1>
        <p>Workforce advisory, management consulting and business software for Singapore companies.</p>
        <div className="h53-actions">
          <Link className="v5-btn v5-btn-light" href="#enquiry">Discuss your business needs <ArrowRight size={18}/></Link>
          <a className="h53-wa" href="https://wa.me/6589407056"><MessageCircle size={19}/> Talk to us on WhatsApp</a>
        </div>
      </div>
    </section>

    <section className="h53-about" aria-labelledby="about-home">
      <div className="wrap h53-about-grid">
        <div><h2 id="about-home">About us</h2><p className="h53-tagline">Bridging Vision. Delivering Value.</p></div>
        <div><p>Nexbridge connects business priorities with the people, processes and technology that support them. Based in Singapore, we help companies make practical decisions and develop solutions around their actual needs.</p><Link className="h53-link" href="/about">Get to know Nexbridge <ArrowUpRight size={17}/></Link></div>
      </div>
    </section>

    <section className="h53-services" aria-labelledby="service-home">
      <div className="wrap">
        <h2 id="service-home">People. Strategy. <em>Technology.</em></h2>
        <p className="h53-section-lead">Bring us the challenge you face today. Together, we can determine the practical next step.</p>
        <div className="h53-feature">
          <div className="h53-feature-copy">
            <div className="h53-icon-dark"><UsersRound size={29} strokeWidth={1.6}/></div>
            <h3>Management consulting &amp; workforce planning</h3>
            <p>Plan your workforce, improve how your teams operate and turn business priorities into practical decisions.</p>
            <ul>{["Workforce needs, skills and capacity planning","Training, onboarding and operational readiness","Business strategy and process improvement"].map(x=><li key={x}><Check size={17}/>{x}</li>)}</ul>
            <Link className="v5-btn v5-btn-light" href="/management-consulting">Explore management consulting <ArrowRight size={17}/></Link>
          </div>
          <div className="h53-feature-photo" role="img" aria-label="Contemporary collaborative office environment"/>
        </div>
        <p className="h53-scope">Workforce advisory is part of our management consulting services; regulated employment placement is outside our scope.</p>
        <div className="h53-secondary">
          <article>
            <Laptop size={34} strokeWidth={1.55}/>
            <div><h3>Build tools that fit your business.</h3><p>HRMS, CRM, websites, customised business software and API integrations.</p><Link className="h53-link" href="/solutions">Business software <ArrowUpRight size={17}/></Link></div>
          </article>
          <article>
            <BrainCircuit size={34} strokeWidth={1.55}/>
            <div><h3>Put technology to work.</h3><p>AI integration, workflow automation and technology advisory for better business decisions.</p><Link className="h53-link" href="/ai-automation">Technology &amp; AI <ArrowUpRight size={17}/></Link></div>
          </article>
        </div>
      </div>
    </section>

    <section className="h53-process" aria-labelledby="process-home">
      <div className="wrap">
        <h2 id="process-home">From your first brief to a practical plan.</h2>
        <ol className="h53-timeline">{stages.map(([title,detail],i)=><li key={title}><span className="h53-step" aria-hidden="true">{i+1}</span><h3>{title}</h3><p>{detail}</p></li>)}</ol>
      </div>
    </section>

    <section className="h53-industries" aria-labelledby="sector-home">
      <div className="wrap">
        <div className="h53-inline-title"><h2 id="sector-home">Industries we focus on</h2><Link className="h53-link" href="/industries">Explore all industries <ArrowUpRight size={17}/></Link></div>
        <div className="h53-sector-row">{sectors.map(({name,Icon})=><div key={name}><Icon size={27} strokeWidth={1.6}/><span>{name}</span></div>)}</div>
      </div>
    </section>

    <section className="h53-why" aria-labelledby="why-home">
      <div className="wrap">
        <h2 id="why-home">A straightforward way to work together.</h2>
        <div className="h53-principles">{principles.map(([title,desc])=><article key={title}><Check size={22}/><div><h3>{title}</h3><p>{desc}</p></div></article>)}</div>
      </div>
    </section>

    <section className="h53-contact" id="enquiry">
      <div className="wrap h53-contact-grid">
        <div className="h53-contact-info"><h2>Let&apos;s talk about what you need.</h2><p>Choose the easiest way to reach our Singapore team.</p><a className="h53-contact-link" href="https://wa.me/6589407056"><MessageCircle size={22}/> WhatsApp +65 8940 7056</a><a className="h53-contact-link" href="tel:+6589407056"><Phone size={20}/> +65 8940 7056</a><a className="h53-contact-link" href="mailto:info@nexbridgeconsultancy.com"><Mail size={20}/> info@nexbridgeconsultancy.com</a><p className="h53-address">230 Victoria Street, #15-01 Bugis Junction Towers<br/>Singapore 188024</p></div>
        <EnquiryBrief compact/>
      </div>
    </section>
  </div>;
}
