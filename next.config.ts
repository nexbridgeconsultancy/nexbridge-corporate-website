import type { NextConfig } from "next";
const config: NextConfig = { poweredByHeader:false, async redirects(){return [{source:"/workforce",destination:"/management-consulting",permanent:true}]}, async headers(){return [{source:"/:path*",headers:[{key:"X-Content-Type-Options",value:"nosniff"},{key:"Referrer-Policy",value:"strict-origin-when-cross-origin"},{key:"X-Frame-Options",value:"SAMEORIGIN"},{key:"Permissions-Policy",value:"camera=(), microphone=(), geolocation=()"}]}] } };
export default config;
