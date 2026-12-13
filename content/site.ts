/**
 * Site-wide facts. Items marked VERIFY need confirmation from Marami
 * (see docs/website-plan.md §8).
 */
export const site = {
  name: "Marami Infotech Limited",
  short: "Marami",
  product: "Realex-ERP",
  tagline: "Real estate, in real time.",
  url: "https://marami.biz",
  email: "info@marami.biz",
  // VERIFY: the old site lists five different numbers.
  phone: { display: "+91 99490 85886", href: "tel:+919949085886" },
  office: { display: "+91 73311 36222", href: "tel:+917331136222" },
  whatsapp: {
    display: "+91 73311 46222",
    href: "https://wa.me/917331146222?text=Hi%20Marami%2C%20I%27d%20like%20a%20demo%20of%20Realex-ERP.",
  },
  address: {
    line1: "# 1-8-308/1/2, Patigadda Colony Road",
    line2: "Police Lines, Secunderabad, Telangana 500003",
  },
  mapUrl: "https://maps.google.com/?q=Marami+Infotech+Ltd+Secunderabad",
  apps: {
    play: "https://play.google.com/store/apps/dev?id=5131803086102366412",
    ios: "https://apps.apple.com/in/developer/maramiinfotech/id1475880307",
  },
  socials: {
    facebook: "https://www.facebook.com/people/Marami-Infotech-Limited/100085252174166",
    x: "https://twitter.com/MaramiMil/",
    instagram: "https://www.instagram.com/marami_mil/",
    linkedin: "https://www.linkedin.com/in/marami-infotech-limited-93996b182/",
  },
  founder: {
    name: "Shylender Tadishetty",
    // VERIFY title wording with Marami.
    title: "Founder & Managing Director",
  },
} as const;

export const navLinks = [
  { label: "Concept", href: "#concept" },
  { label: "Platform", href: "#platform" },
  { label: "Founder", href: "#founder" },
  { label: "Apps", href: "#apps" },
  { label: "Awards", href: "#awards" },
] as const;
