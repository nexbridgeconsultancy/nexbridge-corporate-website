"use client";
import { useState } from "react";
import Link from "next/link";
import { Mail, MessageCircle } from "lucide-react";
const topics = ["I want to hire — workforce planning", "Management consulting", "Business software / HRMS / CRM", "Websites and APIs", "AI and automation", "IT consulting / Cloud & DevOps", "Other business enquiry", "I am looking for a job"];
export default function EnquiryBrief({compact=false}:{compact?:boolean}) {
  const [topic,setTopic]=useState("");
  const job=topic==="I am looking for a job";
  function submit(e:React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if(job)return;
    const data=new FormData(e.currentTarget);
    const channel=(e.nativeEvent as SubmitEvent).submitter?.getAttribute("value")||"whatsapp";
    const message=["Hello Nexbridge, I have a business enquiry.","Name: "+data.get("name"),"Company: "+data.get("company"),"Phone: "+(data.get("phone")||"Not provided"),"Enquiry: "+topic,"Requirements: "+data.get("brief")].join("\n");
    const url=channel==="email"?"mailto:info@nexbridgeconsultancy.com?subject="+encodeURIComponent("Nexbridge enquiry: "+topic)+"&body="+encodeURIComponent(message):"https://wa.me/6589407056?text="+encodeURIComponent(message);
    window.location.assign(url);
  }
  return <form className="v5-enquiry" onSubmit={submit}>
    {!compact&&<><h2>Send a business enquiry</h2><p>Prepare your message and choose WhatsApp or email.</p></>}
    <label>What do you need?<select required name="topic" value={topic} onChange={e=>setTopic(e.target.value)}><option value="">Select an enquiry type</option>{topics.map(x=><option key={x}>{x}</option>)}</select></label>
    {job?<div><p>For job applications and placement support, contact a licensed employment agency directly. Please do not send CVs or personal documents here.</p><Link href="/workforce#job-seekers" className="v5-text-link">Find job-seeker guidance →</Link></div>:<>
      <div className="enquiry-fields">
        <label>Your name<input name="name" required maxLength={100} autoComplete="name" placeholder="Full name"/></label>
        <label>Company<input name="company" required maxLength={120} autoComplete="organization" placeholder="Company name"/></label>
        <label className="enquiry-wide">Phone (optional)<input name="phone" type="tel" maxLength={30} autoComplete="tel" placeholder="+65"/></label>
        <label className="enquiry-wide">Requirements<textarea name="brief" required maxLength={1000} rows={3} placeholder="Tell us briefly what you need"/></label>
      </div>
      <div className="enquiry-actions"><button type="submit" value="whatsapp" className="v5-btn"><MessageCircle size={17}/> Send on WhatsApp</button><button type="submit" value="email" className="v5-btn enquiry-email"><Mail size={17}/> Send by email</button></div>
      <small>Your message opens in WhatsApp or your email app. Nexbridge receives it only when you send it. Please omit confidential information. <Link href="/privacy">Privacy notice</Link>.</small>
    </>}
  </form>;
}
