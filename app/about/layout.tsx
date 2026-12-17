import type { Metadata } from "next";
import type { ReactNode } from "react";
export const metadata: Metadata = {
 title: "About Nexbridge | Singapore Consulting Company",
 description: "Learn about Nexbridge Management Consulting Pte. Ltd., our approach to business consulting, customised software and AI.",
 alternates: { canonical: "/about" },
 openGraph: { title: "About Nexbridge | Singapore Consulting Company", description: "Learn about Nexbridge Management Consulting Pte. Ltd., our approach to business consulting, customised software and AI.", url: "/about" },
 twitter: { title: "About Nexbridge | Singapore Consulting Company", description: "Learn about Nexbridge Management Consulting Pte. Ltd., our approach to business consulting, customised software and AI." }
};
export default function SectionLayout({children}:{children:ReactNode}){return <>{children}</>}
