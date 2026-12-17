/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader:false,
  images:{unoptimized:true},
  serverExternalPackages:["pg","@electric-sql/pglite","nodemailer"],
  async headers(){
    const headers=[
      {key:"X-Content-Type-Options",value:"nosniff"},
      {key:"X-Frame-Options",value:"DENY"},
      {key:"Referrer-Policy",value:"strict-origin-when-cross-origin"},
      {key:"Permissions-Policy",value:"camera=(), microphone=(), geolocation=()"},
      {key:"Content-Security-Policy",value:"frame-ancestors 'none'; base-uri 'self'; object-src 'none'; form-action 'self'"},
    ];
    return [{source:"/:path*",headers},{source:"/admin/:path*",headers:[{key:"Cache-Control",value:"private, no-store, max-age=0"},{key:"X-Robots-Tag",value:"noindex, nofollow"}]},{source:"/portal/:path*",headers:[{key:"Cache-Control",value:"private, no-store, max-age=0"},{key:"X-Robots-Tag",value:"noindex, nofollow"}]}];
  }
};
export default nextConfig;
