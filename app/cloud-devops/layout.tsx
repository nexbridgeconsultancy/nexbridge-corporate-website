import type { Metadata } from "next";
import type { ReactNode } from "react";
export const metadata: Metadata = {
 title: "Cloud & DevOps Consulting Singapore",
 description: "AWS cloud architecture, DevOps, infrastructure automation, MLOps and cloud AI advisory in Singapore.",
 alternates: { canonical: "/cloud-devops" },
 openGraph: { title: "Cloud & DevOps Consulting Singapore", description: "AWS cloud architecture, DevOps, infrastructure automation, MLOps and cloud AI advisory in Singapore.", url: "/cloud-devops" },
 twitter: { title: "Cloud & DevOps Consulting Singapore", description: "AWS cloud architecture, DevOps, infrastructure automation, MLOps and cloud AI advisory in Singapore." }
};
export default function SectionLayout({children}:{children:ReactNode}){return <>{children}</>}
