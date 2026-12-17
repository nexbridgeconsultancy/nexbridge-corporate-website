import type { Metadata } from "next";
import type { ReactNode } from "react";
export const metadata: Metadata = {
 title: "Contact Nexbridge | Singapore Consulting Enquiries",
 description: "Contact Nexbridge in Singapore for custom software, HRMS, CRM, API integration, AI and consulting.",
 alternates: { canonical: "/contact" },
 openGraph: { title: "Contact Nexbridge | Singapore Consulting Enquiries", description: "Contact Nexbridge in Singapore for custom software, HRMS, CRM, API integration, AI and consulting.", url: "/contact" },
 twitter: { title: "Contact Nexbridge | Singapore Consulting Enquiries", description: "Contact Nexbridge in Singapore for custom software, HRMS, CRM, API integration, AI and consulting." }
};
export default function SectionLayout({children}:{children:ReactNode}){return <>{children}</>}
