import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Compass, CloudCog, Code2, BrainCircuit, ArrowRight } from "lucide-react";
import HomeSlideshow from "./components/HomeSlideshow";
import BusinessPreview from "./components/BusinessPreview";
import { products } from "./business-solutions";
import { productIcons } from "./components/ProductIcons";
import { ButtonLink, Closing } from "./components/SiteElements";
export const metadata:Metadata={alternates:{canonical:"/"},openGraph:{url:"/"}};
const consulting=[
 {title:"Management consulting",description:"Business strategy, workforce planning and operational improvement.",href:"/management-consulting",Icon:Compass},
 {title:"IT consulting",description:"Technology strategy, system modernisation and software engineering.",href:"/it-consulting",Icon:Code2},
 {title:"AI & automation",description:"Practical AI adoption, integrated tools and responsible automation.",href:"/ai-automation",Icon:BrainCircuit},
 {title:"Cloud & DevOps",description:"Secure cloud foundations, automation and reliable software delivery.",href:"/cloud-devops",Icon:CloudCog}
];
export default function Home(){return <>
<section className="v5-home-hero"><HomeSlideshow/><div className="wrap v5-hero-content"><span className="v5-eyebrow">Singapore · Business & technology consulting</span><h1>Bridging Vision.<br/><em>Delivering Value.</em></h1><p>From business strategy to customised software, AI and connected systems — we help businesses work smarter, grow and adapt.</p><div className="v5-actions"><ButtonLink href="/solutions" light>Explore our solutions</ButtonLink><Link href="/contact" className="v5-text-link v5-on-dark">Speak to our team <ArrowRight size={18}/></Link></div></div></section>
<section className="v5-section v5-soft"><div className="wrap"><div className="v5-heading"><div><span className="v5-eyebrow">Business solutions</span><h2>Your business.<br/>Your requirements.<br className="v5-mobile-only"/> <em>Your software.</em></h2></div><p>We design, develop, customise, integrate and support tools around the way you work.</p></div><div className="v5-product-grid">{products.map(p=>{const Icon=productIcons[p.icon];return <Link href={"/solutions#"+p.id} className="v5-product-card" key={p.id}><Icon size={27} strokeWidth={1.65}/><h3>{p.title}</h3><p>{p.summary}</p><span>Explore solution <ArrowUpRight size={16}/></span></Link>})}</div></div></section>
<section className="v5-section"><div className="wrap v5-split"><div><span className="v5-eyebrow">Software made for your workflow</span><h2>One connected<br/>business.</h2><p className="v5-lead">Bring people, customers, orders and approvals into systems that your team can actually use. Start with the essentials and evolve as you grow.</p><ButtonLink href="/solutions#custom">Discover custom software</ButtonLink></div><BusinessPreview/></div></section>
<section className="v5-section v5-soft"><div className="wrap"><div className="v5-heading"><div><span className="v5-eyebrow">Consulting & engineering</span><h2>Expertise beyond software.</h2></div><p>Get the right strategy, systems and support to move forward with confidence.</p></div><div className="v5-consult-grid">{consulting.map(({Icon,...x})=><Link className="v5-consult-item" key={x.href} href={x.href}><Icon size={23}/><div><h3>{x.title}</h3><p>{x.description}</p></div><ArrowUpRight size={18}/></Link>)}</div></div></section>
<section className="v5-section v5-compact"><div className="wrap v5-industry-line"><div><span className="v5-eyebrow">Industries</span><h2>Built around your sector.</h2><p>SMEs, professional services, construction, utilities, energy, hospitality, logistics and more.</p></div><ButtonLink href="/industries">Explore industries</ButtonLink></div></section>
<Closing/>
</>}
