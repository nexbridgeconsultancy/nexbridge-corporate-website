"use client";
import {useState} from "react";
import {CheckCircle2,CalendarDays,Users,LayoutDashboard,ArrowRightLeft,ChartNoAxesCombined} from "lucide-react";
const views=[
 {title:"HRMS",heading:"People & attendance",metrics:[["Attendance","View timesheets"],["Leave","Review requests"],["Shifts","Plan coverage"]],rows:[["Leave request","Awaiting review"],["Weekly timesheets","Ready"],["Shift roster","Scheduled"]],Icon:Users},
 {title:"CRM",heading:"Sales workspace",metrics:[["Enquiries","Capture leads"],["Pipeline","Track deals"],["Follow-ups","Plan next steps"]],rows:[["New enquiry","Received"],["Proposal","In progress"],["Follow-up","Scheduled"]],Icon:ChartNoAxesCombined},
 {title:"Operations",heading:"Business operations",metrics:[["Orders","Track work"],["Inventory","Monitor stock"],["Approvals","Review tasks"]],rows:[["Purchase request","Awaiting review"],["Service order","In progress"],["Stock update","Ready"]],Icon:LayoutDashboard},
 {title:"Integrations",heading:"Connected systems",metrics:[["CRM","Customer data"],["Finance","Invoices"],["Messaging","Notifications"]],rows:[["Customer sync","Connected"],["Invoice webhook","Configured"],["Notification flow","Ready"]],Icon:ArrowRightLeft}
];
export default function BusinessPreview(){
 const [active,setActive]=useState(0);const v=views[active];
 return <div className="v5-preview"><div className="v5-preview-top"><span className="v5-preview-brand"><LayoutDashboard size={17}/> Business workspace</span><span>Illustrative interface</span></div><div className="v5-preview-tabs" aria-label="Example workspace views">{views.map((x,i)=><button key={x.title} type="button" aria-pressed={i===active} onClick={()=>setActive(i)}>{x.title}</button>)}</div><div className="v5-preview-content" key={active}><div className="v5-preview-heading"><div><span>WORKSPACE</span><h3>{v.heading}</h3></div><v.Icon size={25}/></div><div className="v5-preview-metrics">{v.metrics.map(([name,detail])=><div key={name}><strong>{name}</strong><small>{detail}</small></div>)}</div><div className="v5-preview-list"><div className="v5-preview-sub"><CalendarDays size={14}/> Recent workflow</div>{v.rows.map(([name,status])=><div key={name}><span>{name}</span><span className="v5-status"><CheckCircle2 size={12}/>{status}</span></div>)}</div></div></div>
}
