export const SITE = {
  name: "Jaweria Peerzada",
  shortName: "Jaweria",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://jaweriapeerzada.com").replace(/\/$/, ""),
  title: "Jaweria Peerzada | Graphic Designer & UI/UX Designer",
  description:
    "Jaweria Peerzada is a graphic designer and UI/UX designer creating distinctive brand identities, website and app interfaces, and campaign visuals. Explore selected projects and get in touch.",
  jobTitle: "Graphic Designer & UI/UX Designer",
  whatsapp: "923271020389",
  web3formsKey:
    process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "9863e70c-bdf6-491a-ba45-43a9d9958f06",
  keywords: [
    "Jaweria Peerzada",
    "graphic designer",
    "UI/UX designer",
    "brand identity design",
    "logo design",
    "social media design",
    "campaign design",
    "website design",
    "mobile app design",
    "freelance designer",
    "portfolio",
  ],
  social: {
    behance: "https://www.behance.net/jaweriap",
    linkedin: "https://www.linkedin.com/in/jaweria-peerzada-a05aa338b/",
    linkedinContact: "https://www.linkedin.com/in/jaweria-ameer-a05aa338b/",
    instagram: "https://www.instagram.com/jaweriapeerzada/",
    shutterstock: "https://www.shutterstock.com/g/Jaweria+Peerzada",
    x: "https://x.com/JaweriaPeerzada",
    pinterest: "https://za.pinterest.com/jaweriapeerzadavu/",
    fiverr: "https://www.fiverr.com/sellers/jaweriapeerzada",
  },
} as const;

export const WA_PROJECT_LINK = `https://wa.me/${SITE.whatsapp}?text=Hi%20Jaweria%2C%20I%20found%20your%20portfolio%20and%20I'd%20like%20to%20talk%20about%20a%20project.`;
export const WA_BOT_LINK = `https://wa.me/${SITE.whatsapp}?text=Hi%20Jaweria%2C%20I%27d%20like%20to%20discuss%20a%20project.`;

export const NAV_LINKS = [
  { id: "home", label: "Home" },
  { id: "services", label: "Services" },
  { id: "process", label: "Process" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "reviews", label: "Reviews" },
] as const;

export const MOBILE_LINKS = [
  ...NAV_LINKS,
  { id: "achievements", label: "Achievements" },
  { id: "contact", label: "Contact" },
] as const;
