import { SITE } from "@/lib/site";
import { projects } from "@/data/projects";

export default function JsonLd() {
  const personId = `${SITE.url}/#person`;
  const siteId = `${SITE.url}/#website`;

  const graph = [
    {
      "@type": "Person",
      "@id": personId,
      name: SITE.name,
      url: SITE.url,
      image: `${SITE.url}/profile-branding.png`,
      jobTitle: SITE.jobTitle,
      description: SITE.description,
      sameAs: [
        SITE.social.behance,
        SITE.social.linkedin,
        SITE.social.instagram,
        SITE.social.shutterstock,
        SITE.social.x,
        SITE.social.pinterest,
        SITE.social.fiverr,
      ],
      knowsAbout: [
        "Graphic design",
        "UI/UX design",
        "Brand identity",
        "Logo design",
        "Social media design",
        "Campaign design",
        "Website design",
        "Mobile app design",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Design services",
        itemListElement: [
          "Graphic Design",
          "UI/UX Design",
          "Brand Identity",
          "Social Media Design",
        ].map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name, provider: { "@id": personId } },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": siteId,
      url: SITE.url,
      name: SITE.name,
      description: SITE.description,
      inLanguage: "en",
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${SITE.url}/#profilepage`,
      url: SITE.url,
      name: SITE.title,
      inLanguage: "en",
      isPartOf: { "@id": siteId },
      about: { "@id": personId },
      mainEntity: { "@id": personId },
    },
    {
      "@type": "ItemList",
      "@id": `${SITE.url}/#projects`,
      name: "Selected design projects by Jaweria Peerzada",
      itemListElement: projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: p.detail.title,
          url: p.detail.behance,
          image: p.detail.image,
          description: p.detail.intro,
          genre: p.detail.category,
          creator: { "@id": personId },
        },
      })),
    },
  ];

  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
