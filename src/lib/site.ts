export const SITE = {
  name: "HR360Flow",
  url: "https://hr360flow.com",
  email: "support@hr360flow.com",
  salesEmail: "support@hr360flow.com",
  apiUrl: (process.env.NEXT_PUBLIC_API_URL || "https://api.hr360flow.com").replace(/\/$/, ""),
  portalDomain: "hr360flow.com",
  adminLogin: "https://admin.hr360flow.com/login",
  playStore: "https://play.google.com/store/apps/details?id=com.hr360flow.worknest_app",
  company: "Epik Technocravers Pvt Ltd",
  companyLegal: "EPIK TECHNOCRAVERS PRIVATE LIMITED",
  siblings: [
    { name: "apna.live", href: "https://apna.live", blurb: "Websites for local businesses" },
    { name: "QuickSamvaad", href: "https://quicksamvaad.com", blurb: "WhatsApp business messaging" },
  ],
};

export const portalUrl = (slug: string) => `https://${slug}.${SITE.portalDomain}/login`;
