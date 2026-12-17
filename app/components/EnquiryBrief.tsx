"use client";
import {useState} from "react";
import {products} from "../business-solutions";
const topics=[...products.map(p=>p.title),"Management consulting","IT consulting","Cloud & DevOps","Other"];
export default function EnquiryBrief(){
 const [goal,setGoal]=useState(""),[company,setCompany]=useState(""),[brief,setBrief]=useState("");
 const href="mailto:info@nexbridgeconsultancy.com?subject="+encodeURIComponent("Nexbridge enquiry: "+(goal||"Business solutions"))+"&body="+encodeURIComponent("Organisation: "+company+"\nService: "+goal+"\nRequirements: "+brief);
 return <div className="v5-enquiry"><h2>Tell us what you need.</h2><p>Prepare a short business enquiry to send from your email application.</p><label>Organisation<input value={company} onChange={e=>setCompany(e.target.value)} maxLength={120} placeholder="Company or business name"/></label><label>Service<select value={goal} onChange={e=>setGoal(e.target.value)}><option value="">Select a service</option>{topics.map(x=><option key={x}>{x}</option>)}</select></label><label>Your requirements<textarea value={brief} onChange={e=>setBrief(e.target.value)} maxLength={1500} rows={5} placeholder="What would you like to build or improve?"/></label><a className="v5-btn" href={href}>Open email enquiry →</a><small>Nothing is submitted to this website. Please omit confidential information.</small></div>
}
