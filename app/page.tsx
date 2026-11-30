import IntelligenceJourney from "./components/IntelligenceJourney";
import type { Metadata } from "next";
import "./homepage-v04.css";
import "./launch-polish.css";
import Link from "next/link";
import { ArrowUpRight,ArrowRight,BriefcaseBusiness,CloudCog,BrainCircuit,Code2,Compass,Building2,HeartPulse,Truck,Factory,CheckCircle2 } from "lucide-react";
import AIInsights from "./components/AIInsights";
import HomeSlideshow from "./components/HomeSlideshow";
export const metadata: Metadata = { alternates: { canonical: "/" }, openGraph: { url: "/" } };
const services=[
{icon:Compass,title:"Management Consulting",description:"Business strategy, operating models and practical transformation planning.",href:"/management-consulting",number:"01"},
{icon:Code2,title:"IT Consulting & Solutions",description:"Technology strategy, architecture and delivery planning.",href:"/it-consulting",number:"02"},
{icon:CloudCog,title:"Cloud & DevOps",description:"Cloud foundations, automation, CI/CD and reliability.",href:"/cloud-devops",number:"03"},
{icon:BrainCircuit,title:"AI & Automation",description:"Connect business priorities with responsible AI, intelligent workflows and measurable outcomes.",href:"/ai-automation",number:"04"}];
const industries=[
{icon:Code2,label:"Technology & SaaS"},
{icon:BriefcaseBusiness,label:"Professional Services"},
{icon:HeartPulse,label:"Healthcare"},
{icon:Building2,label:"Financial Services"},
{icon:Truck,label:"Logistics & Supply Chain"},
{icon:Factory,label:"Growing Enterprises"},{icon:Building2,label:"Civil Infrastructure & Utilities"},{icon:Factory,label:"Energy & Industrial Sectors"}];
export default function Home(){return <div className="n4 nb-polish">
<section className="n4-hero"><HomeSlideshow/><div className="wrap n4-hero-grid">
<div className="n4-hero-copy"><div className="n4-kicker n4-kicker-light">SINGAPORE-BASED · GLOBALLY MINDED</div><h1>Bridging Vision.<br/><span>Delivering Value.</span></h1>
<p className="n4-hero-lead">Reduce complexity. Improve operations. Build for growth.</p><p className="n4-hero-detail">Singapore-based consulting for business transformation, practical AI adoption, modern applications and dependable cloud infrastructure.</p>
<div className="n4-actions"><Link href="/contact" className="n4-primary">Start a Conversation <ArrowUpRight size={19}/></Link><Link href="#services" className="n4-secondary">Explore Our Services <ArrowRight size={18}/></Link></div>
<div className="n4-hero-bottom"><span>STRATEGY</span><i/><span>AI & TECHNOLOGY</span><i/><span>EXECUTION</span></div></div>
<div className="n4-hero-visual nb-original-hero-visual" aria-hidden="true"><div className="n4-visual-halo"/><div className="n4-visual-grid"/></div>
</div></section>
<section className="n4-principles"><div className="wrap n4-principles-inner"><span>OUR APPROACH</span><strong>Understand the challenge.</strong><strong>Define the direction.</strong><strong>Make progress measurable.</strong></div></section>
<IntelligenceJourney/><section className="n4-section" id="services"><div className="wrap"><div className="n4-heading-row"><div><div className="n4-kicker">01 / WHAT WE DO</div><h2>Expertise built around<br/><em>your business goals.</em></h2></div><p>Practical advisory across business operations, technology strategy, AI and modern engineering.</p></div><div className="n4-service-grid">{services.map(s=><Link href={s.href} key={s.number} className="n4-service-card"><div className="n4-card-top"><s.icon size={32} strokeWidth={1.5}/><span>{s.number} / 04</span></div><h3>{s.title}</h3><p>{s.description}</p><div className="n4-card-link">Explore service <ArrowUpRight size={19}/></div></Link>)}</div></div></section>
<AIInsights title="From business ambition to intelligent execution." lead="Connect strategy, AI and engineering through a practical, measurable transformation roadmap." items={[{title:"Discover AI opportunities",body:"Identify business processes where intelligence and automation can create value.",measure:"01 / Strategy & readiness"},{title:"Design intelligent solutions",body:"Explore AI agents, knowledge assistants and integrated workflows.",measure:"02 / Solutions & integration"},{title:"Build for responsible adoption",body:"Plan secure cloud foundations, governance and human oversight.",measure:"03 / Engineering & adoption"}]}/><section className="n4-about"><div className="wrap n4-about-grid"><div className="n4-about-art"><div className="n4-about-ring" aria-hidden="true"/><div className="n4-about-text">From priorities<br/>to <em>progress.</em></div></div><div className="n4-about-copy"><div className="n4-kicker">02 / ABOUT NEXBRIDGE</div><h2>Business first.<br/><em>Technology informed.</em></h2><p>Nexbridge Management Consulting Pte. Ltd. is a Singapore-based management and technology consultancy.</p><p>We focus on understanding business needs, evaluating options and building realistic plans for implementation.</p><div className="n4-checks"><span><CheckCircle2 size={18}/> Business-led assessment</span><span><CheckCircle2 size={18}/> Practical recommendations</span><span><CheckCircle2 size={18}/> Clear implementation priorities</span></div><Link href="/about" className="n4-outline">Our Approach <ArrowUpRight size={18}/></Link></div></div></section>
<section className="n4-section n4-industry-section"><div className="wrap"><div className="n4-heading-row"><div><div className="n4-kicker">03 / SECTOR PERSPECTIVES</div><h2>Context matters.<br/><em>In every industry.</em></h2></div><p>Explore how business and technology challenges vary across sectors.</p></div><div className="n4-industry-grid">{industries.map(x=><Link href="/industries" className="n4-industry" key={x.label}><x.icon size={25} strokeWidth={1.6}/><strong>{x.label}</strong><ArrowUpRight size={16}/></Link>)}</div><p className="n4-industry-note">Areas of advisory focus; not a claim of existing client engagements.</p></div></section>
<section className="n4-cta"><div className="wrap n4-cta-inner"><div><div className="n4-kicker n4-kicker-light">04 / LET&apos;S CONNECT</div><h2>Ready to move<br/><em>forward together?</em></h2><p>Tell us about your priorities and explore the next step.</p></div><Link href="/contact" className="n4-primary n4-primary-light">Get in Touch <ArrowUpRight size={20}/></Link></div></section>
</div>}
