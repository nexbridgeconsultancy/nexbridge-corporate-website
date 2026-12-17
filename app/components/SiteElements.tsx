import Link from "next/link";
import {ArrowUpRight,Check} from "lucide-react";
import type {ReactNode} from "react";
export function ButtonLink({href,children,light=false}:{href:string;children:ReactNode;light?:boolean}){return <Link className={light?"v5-btn v5-btn-light":"v5-btn"} href={href}>{children}<ArrowUpRight size={18} aria-hidden="true"/></Link>}
export function PageHero({label,title,lead,children}:{label:string;title:string;lead:string;children?:ReactNode}){return <section className="v5-inner-hero"><div className="wrap v5-inner-grid"><div><span className="v5-eyebrow">{label}</span><h1>{title}</h1><p>{lead}</p></div>{children&&<div className="v5-inner-action">{children}</div>}</div></section>}
export function Closing({heading="Let’s build what your business needs.",lead="Tell us about your requirements. We’ll discuss a practical next step."}:{heading?:string;lead?:string}){return <section className="v5-closing"><div className="wrap v5-closing-grid"><div><h2>{heading}</h2><p>{lead}</p></div><ButtonLink href="/contact" light>Get in touch</ButtonLink></div></section>}
export function FeatureList({features}:{features:readonly string[]}){return <ul className="v5-features">{features.map(x=><li key={x}><Check size={17} aria-hidden="true"/><span>{x}</span></li>)}</ul>}
