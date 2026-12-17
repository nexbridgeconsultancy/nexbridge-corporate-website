import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight, ArrowUpRight, UsersRound, ContactRound, Globe2, Cable,
  BrainCircuit, CloudCog, Compass, Code2, Workflow, Building2, ChartNoAxesCombined,
  Layers3, PanelsTopLeft, CheckCircle2
} from "lucide-react";
import HomeSlideshow from "./components/HomeSlideshow";
import { ButtonLink } from "./components/SiteElements";
import "./home-v51.css";

export const metadata: Metadata = { alternates: { canonical: "/" }, openGraph: { url: "/" } };

const groups = [
  {
    title: "Manage your business",
    description: "Simplify daily operations and keep your people, customers and information connected.",
    theme: "people",
    items: [
      { label: "HRMS & workforce management", href: "/solutions#hrms", Icon: UsersRound },
      { label: "CRM & customer management", href: "/solutions#crm", Icon: ContactRound },
      { label: "Management consulting", href: "/management-consulting", Icon: Compass },
    ],
  },
  {
    title: "Build your digital presence",
    description: "Reach more customers and develop software that fits the way your business works.",
    theme: "digital",
    items: [
      { label: "Websites & applications", href: "/solutions#websites", Icon: Globe2 },
      { label: "Custom business software", href: "/solutions#custom", Icon: Code2 },
      { label: "API development & integration", href: "/solutions#apis", Icon: Cable },
    ],
  },
  {
    title: "Work smarter with technology",
    description: "Make better decisions, automate routine tasks and build reliable technology foundations.",
    theme: "ai",
    items: [
      { label: "AI tools & automation", href: "/ai-automation", Icon: BrainCircuit },
      { label: "IT consulting", href: "/it-consulting", Icon: Layers3 },
      { label: "Cloud & DevOps", href: "/cloud-devops", Icon: CloudCog },
    ],
  },
] as const;

function ServiceIllustration({ theme }: { theme: string }) {
  return <div className={"h51-illustration h51-illustration-" + theme} aria-hidden="true">
    {theme === "people" ? <>
      <div className="h51-mini h51-people"><UsersRound size={24}/><span className="h51-lines"><i/><i/></span><span className="h51-check"><CheckCircle2 size={18}/></span></div>
      <div className="h51-mini h51-customers"><ContactRound size={24}/><span className="h51-lines"><i/><i/></span><span className="h51-check"><CheckCircle2 size={18}/></span></div>
      <div className="h51-mini h51-people-chart"><ChartNoAxesCombined size={30}/><div className="h51-bars"><i/><i/><i/><i/></div></div>
    </> : theme === "digital" ? <>
      <div className="h51-browser"><div className="h51-browser-top"><i/><i/><i/></div><div className="h51-browser-content"><div><i/><i/><i/></div><PanelsTopLeft size={37}/></div></div>
      <div className="h51-float h51-code"><Code2 size={23}/></div><div className="h51-float h51-cable"><Cable size={23}/></div>
    </> : <>
      <div className="h51-ai-network"><div className="h51-ai-center"><BrainCircuit size={39} strokeWidth={1.5}/></div><div className="h51-node h51-node-top"><CloudCog size={22}/></div><div className="h51-node h51-node-left"><Workflow size={22}/></div><div className="h51-node h51-node-right"><ChartNoAxesCombined size={22}/></div></div>
    </>}
  </div>;
}
export default function Home() {
  return <div className="h51">
    <section className="v5-home-hero h51-hero">
      <HomeSlideshow/>
      <div className="wrap v5-hero-content">
        <span className="v5-eyebrow">Singapore · Business & technology consulting</span>
        <h1>Bridging Vision.<br/><em>Delivering Value.</em></h1>
        <p>Business consulting, customised software and AI solutions for the way you work.</p>
        <div className="v5-actions"><ButtonLink href="/solutions" light>Explore our solutions</ButtonLink><Link href="/contact" className="v5-text-link v5-on-dark">Contact us <ArrowRight size={18}/></Link></div>
      </div>
    </section>

    <section className="h51-section h51-about" aria-labelledby="h51-about-title">
      <div className="wrap h51-about-grid">
        <div>
          <span className="h51-kicker">About us</span>
          <h2 id="h51-about-title">Your partner in business<br className="h51-desktop-break"/> and technology.</h2>
          <p>Nexbridge is a Singapore-based consultancy helping organisations improve their operations, connect their systems and grow through practical technology.</p>
          <p>From managing employees and customers to building websites, integrating APIs and adopting AI, we turn your business requirements into workable solutions.</p>
          <Link className="h51-link" href="/about">About Nexbridge <ArrowUpRight size={18}/></Link>
        </div>
        <div className="h51-connection" aria-label="Nexbridge connects your business with practical technology">
          <div className="h51-connect-node"><div className="h51-connect-icon"><Building2 size={30} strokeWidth={1.65}/></div><strong>Your business</strong><span>People · Customers · Operations</span></div>
          <div className="h51-connector"><div className="h51-connect-line"/><div className="h51-bridge"><Workflow size={25} strokeWidth={1.7}/><span>Nexbridge</span></div><div className="h51-connect-line"/></div>
          <div className="h51-connect-node"><div className="h51-connect-icon h51-tech-icon"><Layers3 size={30} strokeWidth={1.65}/></div><strong>Connected technology</strong><span>Software · Integration · AI</span></div>
        </div>
      </div>
    </section>

    <section className="h51-section h51-services" aria-labelledby="h51-services-title">
      <div className="wrap">
        <div className="h51-title-row"><h2 id="h51-services-title">What we do</h2><Link className="h51-link" href="/solutions">All business solutions <ArrowUpRight size={18}/></Link></div>
        <div className="h51-services-grid">
          {groups.map(group => <article className="h51-service" key={group.theme}>
            <ServiceIllustration theme={group.theme}/>
            <div className="h51-service-copy"><h3>{group.title}</h3><p>{group.description}</p>
              <ul>{group.items.map(({ label, href, Icon }) => <li key={href}><Link href={href}><Icon size={18} strokeWidth={1.7}/><span>{label}</span><ArrowUpRight size={14}/></Link></li>)}</ul>
            </div>
          </article>)}
        </div>
      </div>
    </section>

    <section className="h51-section h51-industries">
      <div className="wrap h51-industries-row">
        <div><h2>Industries we serve</h2><p>Small and growing businesses, professional services, construction, energy, hospitality, logistics and more.</p></div>
        <Link className="h51-link" href="/industries">Explore industries <ArrowUpRight size={18}/></Link>
      </div>
    </section>
    <section className="h51-contact">
      <div className="wrap h51-contact-row"><div><h2>Let’s discuss your business.</h2><p>Tell us what you need. We’ll help you find the right solution.</p></div><ButtonLink href="/contact" light>Get in touch</ButtonLink></div>
    </section>
  </div>;
}
