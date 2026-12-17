"use client";
import { useState } from "react";
import Link from "next/link";
import { MessageCircle } from "lucide-react";
const topics = ["I want to hire — workforce planning", "Management consulting", "Business software / HRMS / CRM", "Websites and APIs", "AI and automation", "IT consulting / Cloud & DevOps", "Other business enquiry", "I am looking for a job"];
export default function EnquiryBrief({compact=false}:{compact?:boolean}) {
  const [topic,setTopic]=useState("");
  const job=topic==="I am looking for a job";
  function submit(e:React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if(job)return;
    const data=new FormData(e.currentTarget);
    const message=["Hello Nexbridge, I have a business enquiry.","Name: "+data.get("name"),"Company: "+data.get("company"),"Phone: "+data.get("phone"),"Enquiry: "+topic,"Requirements: "+data.get("brief")].join("\n");
    window.location.assign("https://wa.me/6589407056?text="+encodeURIComponent(message));
  }
  return <form className="v5-enquiry" onSubmit={submit}>
    {!compact&&<><h2>Send a business enquiry</h2><p>Tell us what you need and continue in WhatsApp.</p></>}
    <label>What do you need?<select required name="topic" value={topic} onChange={e=>setTopic(e.target.value)}><option value="">Select an enquiry type</option>{topics.map(x=><option key={x}>{x}</option>)}</select></label>
    {job?<div><p>For job applications and placement support, contact a licensed employment agency directly. Please do not send CVs or personal documents here.</p><Link href="/workforce#job-seekers" className="v5-text-link">Find job-seeker guidance →</Link></div>:<>
      <label>Your name<input name="name" required maxLength={100} autoComplete="name" placeholder="Full name"/></label>
      <label>Company<input name="company" required maxLength={120} autoComplete="organization" placeholder="Company name"/></label>
      <label>Phone<input name="phone" type="tel" required maxLength={30} autoComplete="tel" placeholder="+65"/></label>
      <label>Requirements<textarea name="brief" required maxLength={1000} rows={3} placeholder="Tell us briefly what you need"/></label>
      <button type="submit" className="v5-btn"><MessageCircle size={18}/> Continue in WhatsApp</button>
      <small>Nothing is sent until you send the prepared message in WhatsApp. Please omit confidential information. <Link href="/privacy">Privacy notice</Link>.</small>
    </>}
  </form>;
}
