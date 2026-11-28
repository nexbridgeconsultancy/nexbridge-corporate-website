import type { Metadata } from "next";
import type { ReactNode } from "react";
export const metadata: Metadata = {
 title: "Management Consulting & Business Advisory Singapore",
 description: "Business strategy, workforce planning, AI readiness, intelligent operations and transformation advisory in Singapore.",
 alternates: { canonical: "/management-consulting" },
 openGraph: { title: "Management Consulting & Business Advisory Singapore", description: "Business strategy, workforce planning, AI readiness, intelligent operations and transformation advisory in Singapore.", url: "/management-consulting" },
 twitter: { title: "Management Consulting & Business Advisory Singapore", description: "Business strategy, workforce planning, AI readiness, intelligent operations and transformation advisory in Singapore." }
};
export default function SectionLayout({children}:{children:ReactNode}){return <>{children}</>}
