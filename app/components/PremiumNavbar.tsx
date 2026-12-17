"use client";
import {useEffect,useState,useRef} from "react";
import Image from "next/image";
import Link from "next/link";
import {usePathname} from "next/navigation";
import {Menu,X,ChevronDown} from "lucide-react";
const consulting=[{label:"Management consulting",href:"/management-consulting"},{label:"Business software",href:"/solutions"},{label:"AI & automation",href:"/ai-automation"},{label:"IT consulting",href:"/it-consulting"},{label:"Cloud & DevOps",href:"/cloud-devops"}];
export default function PremiumNavbar(){
 const path=usePathname(),[open,setOpen]=useState(false),[drop,setDrop]=useState(false);
 const ref=useRef<HTMLDivElement>(null),trigger=useRef<HTMLButtonElement>(null),menu=useRef<HTMLButtonElement>(null);
 function close(){setOpen(false);setDrop(false)}
 useEffect(()=>{function outside(e:PointerEvent){if(ref.current&&!ref.current.contains(e.target as Node))setDrop(false)}document.addEventListener("pointerdown",outside);return()=>document.removeEventListener("pointerdown",outside)},[]);
 const link=(href:string,label:string,extra="")=><Link key={href} href={href} className={`v5-nav-link ${extra} ${path===href?"v5-current":""}`} aria-current={path===href?"page":undefined} onClick={close}>{label}</Link>;
 return <header className="v5-header" onKeyDown={e=>{if(e.key==="Escape"){if(drop){setDrop(false);trigger.current?.focus()}else if(open){setOpen(false);menu.current?.focus()}}}}><div className="wrap v5-nav"><Link href="/" className="v5-brand" aria-label="Nexbridge homepage" onClick={close}><Image src="/images/branding/nexbridge-c2.png" alt="Nexbridge" width={180} height={90} priority/></Link><button type="button" ref={menu} className="v5-menu-toggle" aria-expanded={open} aria-controls="v5-nav-links" aria-label={open?"Close navigation":"Open navigation"} onClick={()=>{setOpen(!open);setDrop(false)}}>{open?<X/>:<Menu/>}</button><nav id="v5-nav-links" className={"v5-nav-links"+(open?" is-open":"")} aria-label="Main navigation">{link("/","Home")}{link("/workforce","Workforce")}<div className="v5-dropdown" ref={ref}><button className={"v5-nav-link"+(consulting.some(x=>x.href===path)?" v5-current":"")} ref={trigger} onClick={()=>setDrop(!drop)} aria-expanded={drop} aria-controls="v5-consult-menu">Services <ChevronDown size={15}/></button>{drop&&<div id="v5-consult-menu" className="v5-dropdown-panel">{consulting.map(x=>link(x.href,x.label))}</div>}</div>{link("/industries","Industries")}{link("/about","About")}{link("/contact","Contact")}{link("/contact#enquiry","Discuss your needs","v5-nav-contact")}</nav></div></header>
}
