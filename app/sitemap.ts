import type { MetadataRoute } from "next";
const base="https://www.nexbridgeconsultancy.com";
export default function sitemap(): MetadataRoute.Sitemap {
 return ["/","/workforce","/about","/solutions","/management-consulting","/it-consulting","/cloud-devops","/ai-automation","/industries","/contact","/privacy"].map(path=>({url:base+path,changeFrequency:"monthly" as const,priority:path==="/"?1:0.6}));
}
