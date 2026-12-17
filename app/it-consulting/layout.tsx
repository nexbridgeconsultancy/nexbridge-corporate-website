import type { Metadata } from "next";
import type { ReactNode } from "react";
export const metadata: Metadata = {
 title: "IT Consulting & Technology Advisory Singapore",
 description: "IT consulting, custom HRMS, CRM, software development, websites and API integration in Singapore.",
 alternates: { canonical: "/it-consulting" },
 openGraph: { title: "IT Consulting & Technology Advisory Singapore", description: "IT consulting, custom HRMS, CRM, software development, websites and API integration in Singapore.", url: "/it-consulting" },
 twitter: { title: "IT Consulting & Technology Advisory Singapore", description: "IT consulting, custom HRMS, CRM, software development, websites and API integration in Singapore." }
};
export default function SectionLayout({children}:{children:ReactNode}){return <>{children}</>}
