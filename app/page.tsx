import { site } from "@/content/site";
import { faqs } from "@/content/home";
import { Hero } from "@/components/home/Hero";
import { TrustMarquee } from "@/components/home/TrustMarquee";
import { Concept } from "@/components/home/Concept";
import { Stats } from "@/components/home/Stats";
import { Platform } from "@/components/home/Platform";
import { LayoutDemo } from "@/components/home/LayoutDemo";
import { Founder } from "@/components/home/founder/Founder";
import { Apps } from "@/components/home/Apps";
import { Awards } from "@/components/home/Awards";
import { WhyMarami } from "@/components/home/WhyMarami";
import { Faq } from "@/components/home/Faq";
import { FinalCta } from "@/components/home/FinalCta";
import { Footer } from "@/components/layout/Footer";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#org`,
      name: site.name,
      url: site.url,
      logo: `${site.url}/brand/marami-logo@2x.png`,
      email: site.email,
      telephone: "+91-99490-85886",
      foundingDate: "1992",
      address: {
        "@type": "PostalAddress",
        streetAddress: `${site.address.line1}, Police Lines`,
        addressLocality: "Secunderabad",
        addressRegion: "Telangana",
        postalCode: "500003",
        addressCountry: "IN",
      },
      founder: { "@type": "Person", name: site.founder.name },
      sameAs: Object.values(site.socials),
      award: ["ET Excellence Telangana 2026 — Excellence in Software Product Development"],
    },
    {
      "@type": "SoftwareApplication",
      name: "Realex-ERP",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Windows, Android, iOS",
      publisher: { "@id": `${site.url}/#org` },
      description: "ERP software for real estate companies: plot sales, associates and commissions, digital layouts, CRM, accounts, payroll and mobile apps.",
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

export default function Home() {
  return (
    <>
      <main id="main">
        <Hero />
        <TrustMarquee />
        <Concept />
        <Stats />
        <Platform />
        <LayoutDemo />
        <Founder />
        <Apps />
        <Awards />
        <WhyMarami />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
