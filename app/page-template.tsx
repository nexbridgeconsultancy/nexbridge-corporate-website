import Link from "next/link";
import {ArrowUpRight,Building2,CloudCog,Workflow,Code2} from "lucide-react";
import {PageHero,Closing,FeatureList,ButtonLink} from "./components/SiteElements";
type Section={heading:string;body:string;bullets?:string[]};
type PageType="it-consulting"|"cloud-devops"|"management-consulting"|"industries";
const extras={
 "it-consulting":{title:"Build the tools your team needs.",text:"Custom HRMS, CRM, websites, business applications and API integration — configured or developed for your workflows.",href:"/solutions",cta:"Explore business solutions",Icon:Code2},
 "cloud-devops":{title:"From cloud foundations to ongoing reliability.",text:"Architecture, infrastructure automation, delivery pipelines and operational support can be scoped together.",href:"/contact",cta:"Discuss cloud requirements",Icon:CloudCog},
 "management-consulting":{title:"Connect strategy with practical tools.",text:"Pair workforce and operational planning with HRMS, scheduling, approvals and reporting tailored to your organisation.",href:"/solutions#hrms",cta:"Explore workforce tools",Icon:Workflow},
 "industries":{title:"Different sectors, tailored solutions.",text:"We adapt workflows, software and consulting to your requirements rather than offer a one-size-fits-all package.",href:"/solutions",cta:"Explore business solutions",Icon:Building2}
};
export function InnerPage({eyebrow,title,lead,sections,pageType="it-consulting"}:{eyebrow:string;title:string;lead:string;sections:Section[];pageType?:PageType}){
 const x=extras[pageType];return <><PageHero label={eyebrow} title={title} lead={lead}><ButtonLink href="/contact" light>Discuss your priorities</ButtonLink></PageHero><section className="v5-section"><div className="wrap"><div className="v5-heading"><h2>{pageType==="industries"?"Sectors we focus on":"How we can help"}</h2></div><div className="v5-capability-grid">{sections.map(s=><article key={s.heading}><h3>{s.heading}</h3><p>{s.body}</p>{s.bullets&&<FeatureList features={s.bullets}/>}</article>)}</div></div></section><section className="v5-section v5-soft v5-compact"><div className="wrap v5-feature-banner"><div className="v5-detail-icon"><x.Icon size={34}/></div><div><h2>{x.title}</h2><p>{x.text}</p><Link className="v5-text-link" href={x.href}>{x.cta} <ArrowUpRight size={18}/></Link></div></div></section><Closing/></>
}
