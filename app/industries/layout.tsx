import type { Metadata } from "next";
import type { ReactNode } from "react";
export const metadata: Metadata = {
 title: "Industries | Nexbridge Consulting Singapore",
 description: "Explore sector-specific AI and consulting opportunities across technology, infrastructure, utilities, energy, logistics and professional services.",
 alternates: { canonical: "/industries" },
 openGraph: { title: "Industries | Nexbridge Consulting Singapore", description: "Explore sector-specific AI and consulting opportunities across technology, infrastructure, utilities, energy, logistics and professional services.", url: "/industries" },
 twitter: { title: "Industries | Nexbridge Consulting Singapore", description: "Explore sector-specific AI and consulting opportunities across technology, infrastructure, utilities, energy, logistics and professional services." }
};
export default function SectionLayout({children}:{children:ReactNode}){return <>{children}</>}
