export type FilterKey = "all" | "graphic" | "uiux" | "branding" | "campaign";

export type ProjectDetail = {
  category: string;
  title: string;
  intro: string;
  problem: string;
  solution: string;
  role: string;
  tools: string;
  behance: string;
  image: string;
};

export type Project = {
  key: string;
  categories: string[];
  href: string;
  image: string;
  alt: string;
  label: string;
  title: string;
  detail: ProjectDetail;
};

export const FILTERS: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All" },
  { key: "graphic", label: "Graphic Design" },
  { key: "uiux", label: "UI/UX" },
  { key: "branding", label: "Branding" },
  { key: "campaign", label: "Campaigns" },
];

export const projects: Project[] = [
  {
    "key": "barns",
    "categories": [
      "graphic",
      "campaign"
    ],
    "href": "https://www.behance.net/gallery/258937585/Barns-Caf-Arabic-Coffee-Campaign-Posters?platform=direct",
    "image": "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/b4b3f3258937585.6b0511eb7b0f8.jpg",
    "alt": "Barn's Café Arabic coffee campaign poster",
    "label": "Graphic Design · Campaign",
    "title": "Barns Café — Arabic Coffee Campaign Posters",
    "detail": {
      "category": "Graphic Design · Campaign",
      "title": "Barns Café — Arabic Coffee Campaign Posters",
      "intro": "A campaign poster series celebrating Barns Café and the familiar ritual of Arabic coffee through bold, culturally rooted visuals.",
      "problem": "The campaign needed to make the coffee and its Arabic heritage feel immediately recognizable while giving each poster its own inviting moment.",
      "solution": "A rich green palette, expressive Arabic typography and product-led compositions bring the campaign together as a distinctive, cohesive series.",
      "role": "Campaign concept, art direction, Arabic typography, product composition and final poster design.",
      "tools": "Photoshop · Illustrator · Campaign posters",
      "behance": "https://www.behance.net/gallery/258937585/Barns-Caf-Arabic-Coffee-Campaign-Posters?platform=direct",
      "image": "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/b4b3f3258937585.6b0511eb7b0f8.jpg"
    }
  },
  {
    "key": "smartResume",
    "categories": [
      "uiux"
    ],
    "href": "https://www.behance.net/gallery/259194219/Smart-Resume-Screener-Job-Board-AI-Hiring-Platform?platform=direct",
    "image": "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/7d2cc4259194219.6b0c0c26ed9ac.png",
    "alt": "Smart Resume Screener AI hiring platform interface",
    "label": "UI/UX · Web Platform",
    "title": "Smart Resume Screener — AI Hiring Platform",
    "detail": {
      "category": "UI/UX · Web Platform",
      "title": "Smart Resume Screener — AI Hiring Platform",
      "intro": "A hiring platform concept that brings resume screening, job discovery and candidate recommendations into one clear workspace.",
      "problem": "Recruiters and job seekers need a clearer way to review applications and surface relevant opportunities without navigating disconnected tools.",
      "solution": "A structured dashboard organizes candidate matches, hiring activity and job information into a focused interface with clear next steps.",
      "role": "Product UX, dashboard structure, wireframing, UI design and visual system.",
      "tools": "Figma · UI/UX · Web platform design",
      "behance": "https://www.behance.net/gallery/259194219/Smart-Resume-Screener-Job-Board-AI-Hiring-Platform?platform=direct",
      "image": "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/7d2cc4259194219.6b0c0c26ed9ac.png"
    }
  },
  {
    "key": "zakriya",
    "categories": [
      "uiux"
    ],
    "href": "https://www.behance.net/gallery/258613195/Zakriya-Islamic-Devotion-Dhikr-App?platform=direct",
    "image": "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/3447be258613195.6afc13d6e2e9d.png",
    "alt": "Zakriya Islamic devotion and Dhikr app design",
    "label": "UI/UX · Mobile App",
    "title": "Zakriya — Dhikr App",
    "detail": {
      "category": "UI/UX · Mobile App",
      "title": "Zakriya — Islamic Devotion & Dhikr App",
      "intro": "A mobile companion designed to support daily Islamic devotion and make dhikr and worship tools easy to reach.",
      "problem": "Daily devotional tools and prayer information should feel calm, accessible and straightforward to use throughout the day.",
      "solution": "A focused mobile experience brings devotional content and useful daily information into a clear, consistent interface.",
      "role": "Mobile UX, user flows, wireframing, UI design and visual direction.",
      "tools": "Figma · UI/UX · Mobile app design",
      "behance": "https://www.behance.net/gallery/258613195/Zakriya-Islamic-Devotion-Dhikr-App?platform=direct",
      "image": "https://mir-s3-cdn-cf.behance.net/project_modules/fs_webp/3447be258613195.6afc13d6e2e9d.png"
    }
  },
  {
    "key": "nova",
    "categories": [
      "graphic",
      "campaign"
    ],
    "href": "https://www.behance.net/gallery/255513933/Nova-Refresh-A-Vibrant-Multiverse-Campaign",
    "image": "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/62a1f9255513933.Y3JvcCwxNDAwLDEwOTUsMCwxNTU.png",
    "alt": "Nova Refresh campaign",
    "label": "Campaign",
    "title": "Nova Refresh",
    "detail": {
      "category": "Campaign",
      "title": "Nova Refresh",
      "intro": "A vibrant campaign direction designed to give Nova Refresh a playful, energetic visual world.",
      "problem": "The campaign needed a bold visual language that could feel memorable across social content while keeping the product easy to recognise.",
      "solution": "I created a colourful campaign system with expressive compositions, clear product moments and a flexible layout language for digital promotion.",
      "role": "Campaign concept, art direction, graphic design, composition and final social artwork.",
      "tools": "Photoshop · Illustrator · Campaign design",
      "behance": "https://www.behance.net/gallery/255513933/Nova-Refresh-A-Vibrant-Multiverse-Campaign",
      "image": "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/62a1f9255513933.Y3JvcCwxNDAwLDEwOTUsMCwxNTU.png"
    }
  },
  {
    "key": "streetwear",
    "categories": [
      "graphic",
      "campaign"
    ],
    "href": "https://www.behance.net/gallery/254766415/Streetwear-Social-Media-Campaign-Instagram-Carousel-Ads",
    "image": "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/2b2ef2254766415.Y3JvcCwzODM1LDMwMDAsMzMyLDA.png",
    "alt": "Streetwear social media campaign",
    "label": "Social / Campaign",
    "title": "Streetwear Social Media Campaign",
    "detail": {
      "category": "Social / Campaign",
      "title": "Streetwear Social Media Campaign",
      "intro": "A bold Instagram carousel system created to give a streetwear brand a stronger, more consistent social presence.",
      "problem": "The campaign needed to communicate attitude and product value quickly while keeping every carousel slide recognisable as part of the same brand.",
      "solution": "I built a high-impact visual direction with strong typography, product-focused compositions and a repeatable layout system that makes the campaign feel cohesive from the first slide to the last.",
      "role": "Concept development, art direction, graphic design, layout, typography and final social-media-ready artwork.",
      "tools": "Photoshop · Illustrator · Social media carousel design",
      "behance": "https://www.behance.net/gallery/254766415/Streetwear-Social-Media-Campaign-Instagram-Carousel-Ads",
      "image": "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/2b2ef2254766415.Y3JvcCwzODM1LDMwMDAsMzMyLDA.png"
    }
  },
  {
    "key": "nefa",
    "categories": [
      "graphic",
      "campaign"
    ],
    "href": "https://www.behance.net/gallery/251043383/Nefa-Water-Beats-the-Summer-Heat-Advertising-Campaign",
    "image": "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/f234f2251043383.Y3JvcCw4NzksNjg3LDAsOA.png",
    "alt": "Nefa Water campaign",
    "label": "Advertising Campaign",
    "title": "Nefa Water — Summer Heat",
    "detail": {
      "category": "Advertising Campaign",
      "title": "Nefa Water — Summer Heat",
      "intro": "A refreshing advertising concept designed to make a bottled-water campaign feel energetic, seasonal and instantly understandable.",
      "problem": "The campaign needed to cut through busy summer advertising while keeping the product as the clear visual hero.",
      "solution": "I combined a bright summer art direction with strong product placement, depth and clean messaging so the creative feels fresh without becoming cluttered.",
      "role": "Creative direction, composition, retouching, typography and final advertising artwork.",
      "tools": "Photoshop · Advertising design · Product composition",
      "behance": "https://www.behance.net/gallery/251043383/Nefa-Water-Beats-the-Summer-Heat-Advertising-Campaign",
      "image": "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/f234f2251043383.Y3JvcCw4NzksNjg3LDAsOA.png"
    }
  },
  {
    "key": "hajj",
    "categories": [
      "graphic",
      "campaign"
    ],
    "href": "https://www.behance.net/gallery/249685087/Hajj-Umrah-Travel-Services-Social-Media-Campaign",
    "image": "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/57ede3249685087.Y3JvcCwxMzA5LDEwMjQsMTcxLDA.png",
    "alt": "Hajj and Umrah travel social media campaign",
    "label": "Social / Campaign",
    "title": "Hajj & Umrah Travel Campaign",
    "detail": {
      "category": "Social / Campaign",
      "title": "Hajj & Umrah Travel Campaign",
      "intro": "A respectful social campaign created to communicate Hajj and Umrah travel services with clarity and warmth.",
      "problem": "The campaign needed to present essential travel information in a calm, trustworthy and visually consistent way.",
      "solution": "I developed a clean social media direction that balances informative layouts with inviting imagery and a clear visual hierarchy.",
      "role": "Campaign design, layout, typography, visual direction and social media artwork.",
      "tools": "Photoshop · Social media design · Campaign layouts",
      "behance": "https://www.behance.net/gallery/249685087/Hajj-Umrah-Travel-Services-Social-Media-Campaign",
      "image": "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/57ede3249685087.Y3JvcCwxMzA5LDEwMjQsMTcxLDA.png"
    }
  },
  {
    "key": "brochure",
    "categories": [
      "graphic",
      "branding"
    ],
    "href": "https://www.behance.net/gallery/249043223/Twafuq-Almasiya-Corporate-Brochure-Design",
    "image": "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/e523d5249043223.Y3JvcCwxNDM4LDExMjUsMzIsMA.png",
    "alt": "Twafuq Almasiya corporate brochure",
    "label": "Brand Identity",
    "title": "Twafuq Almasiya Brochure",
    "detail": {
      "category": "Brand Identity",
      "title": "Twafuq Almasiya Brochure",
      "intro": "A polished corporate brochure designed to present Twafuq Almasiya with a clear and confident visual identity.",
      "problem": "The brochure needed to organise company information while maintaining a professional, consistent brand presentation.",
      "solution": "I combined structured layouts, bilingual-friendly hierarchy and a restrained visual system to make the content easy to scan and remember.",
      "role": "Editorial layout, brand application, typography and presentation design.",
      "tools": "Photoshop · Illustrator · Brochure design",
      "behance": "https://www.behance.net/gallery/249043223/Twafuq-Almasiya-Corporate-Brochure-Design",
      "image": "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/e523d5249043223.Y3JvcCwxNDM4LDExMjUsMzIsMA.png"
    }
  },
  {
    "key": "growth",
    "categories": [
      "uiux"
    ],
    "href": "https://www.behance.net/gallery/248850863/UIUX-Case-Study-A-Growth-Driven-Agency-Website",
    "image": "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/0a5b8f248850863.Y3JvcCwzMzk1LDI2NTUsMzAyLDUzNw.png",
    "alt": "Growth driven agency website UI UX",
    "label": "UI/UX",
    "title": "Growth-Driven Agency Website",
    "detail": {
      "category": "UI/UX",
      "title": "Growth-Driven Agency Website",
      "intro": "A conversion-focused agency website concept that turns a complex service offering into a clear digital journey.",
      "problem": "The agency needed a website that could explain its value quickly, organise multiple services and guide visitors toward action.",
      "solution": "I structured the experience around strong hierarchy, modular sections, clear calls to action and a visual system that balances credibility with a modern digital feel.",
      "role": "UX structure, wireframing, visual design, responsive layouts and UI detailing.",
      "tools": "Figma · UI/UX · Responsive web design",
      "behance": "https://www.behance.net/gallery/248850863/UIUX-Case-Study-A-Growth-Driven-Agency-Website",
      "image": "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/0a5b8f248850863.Y3JvcCwzMzk1LDI2NTUsMzAyLDUzNw.png"
    }
  },
  {
    "key": "sss",
    "categories": [
      "graphic",
      "branding"
    ],
    "href": "https://www.behance.net/gallery/248621719/SSS-Automotive-Branding-Poster-Design-Case-Study",
    "image": "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/570eb2248621719.Y3JvcCwxNTgxLDEyMzYsMTI5LDk3.png",
    "alt": "SSS automotive branding and poster design",
    "label": "Branding / Posters",
    "title": "SSS Automotive Branding",
    "detail": {
      "category": "Branding / Posters",
      "title": "SSS Automotive Branding",
      "intro": "An automotive branding and poster direction built around a strong, high-performance visual presence.",
      "problem": "The brand needed campaign visuals that could feel bold and recognisable across promotional formats.",
      "solution": "I developed a graphic system using confident typography, strong contrast and automotive-led compositions for a cohesive campaign feel.",
      "role": "Branding, poster design, composition, typography and campaign artwork.",
      "tools": "Photoshop · Illustrator · Branding · Poster design",
      "behance": "https://www.behance.net/gallery/248621719/SSS-Automotive-Branding-Poster-Design-Case-Study",
      "image": "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/570eb2248621719.Y3JvcCwxNTgxLDEyMzYsMTI5LDk3.png"
    }
  },
  {
    "key": "tekspace",
    "categories": [
      "uiux"
    ],
    "href": "https://www.behance.net/gallery/227365951/Case-Study-Redesigning-Tekspace-website?platform=direct",
    "image": "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/3ad8c3227365951.Y3JvcCw0MzE0LDMzNzUsOTYsMA.png",
    "alt": "Tekspace website redesign case study",
    "label": "UI/UX · Web Design",
    "title": "Tekspace Website Redesign",
    "detail": {
      "category": "UI/UX · Web Design",
      "title": "Tekspace Website Redesign",
      "intro": "A website redesign case study focused on making the Tekspace digital experience clearer and easier to navigate.",
      "problem": "Visitors need to understand Tekspace and find relevant information without working through a confusing or crowded website.",
      "solution": "The redesign organizes content into a clearer page structure and uses a more intentional visual hierarchy to help visitors move through the experience.",
      "role": "UX research, information architecture, wireframing, website UI design and responsive design.",
      "tools": "Figma · UI/UX · Website redesign",
      "behance": "https://www.behance.net/gallery/227365951/Case-Study-Redesigning-Tekspace-website?platform=direct",
      "image": "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/3ad8c3227365951.Y3JvcCw0MzE0LDMzNzUsOTYsMA.png"
    }
  },
  {
    "key": "roomify",
    "categories": [
      "uiux"
    ],
    "href": "https://www.behance.net/gallery/242174379/Roomify-Furniture-Home-Decor-App-UIUX-Design?platform=direct",
    "image": "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/89ae66242174379.Y3JvcCwyNTU5LDIwMDEsMjIxLDA.png",
    "alt": "Roomify furniture and home decor app UI/UX design",
    "label": "UI/UX · Mobile App",
    "title": "Roomify — Furniture & Home Decor App",
    "detail": {
      "category": "UI/UX · Mobile App",
      "title": "Roomify — Furniture & Home Decor App",
      "intro": "A furniture and home decor app concept designed to make browsing and choosing pieces for a home feel approachable.",
      "problem": "Finding furniture and decor involves comparing products and imagining how they will fit into a home; the app experience needs to keep discovery clear and simple.",
      "solution": "A focused mobile shopping experience organizes home products into easy-to-explore screens and gives product discovery a clean, consistent visual flow.",
      "role": "Mobile UX, user flows, wireframing, UI design and visual design.",
      "tools": "Figma · UI/UX · Mobile app design",
      "behance": "https://www.behance.net/gallery/242174379/Roomify-Furniture-Home-Decor-App-UIUX-Design?platform=direct",
      "image": "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/89ae66242174379.Y3JvcCwyNTU5LDIwMDEsMjIxLDA.png"
    }
  },
  {
    "key": "grocery",
    "categories": [
      "uiux"
    ],
    "href": "https://www.behance.net/gallery/221085673/Smart-Grocery-App-Minimal-User-Friendly-UIUX?platform=direct",
    "image": "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/f4c0c7221085673.Y3JvcCwxMjgwLDEwMDEsMCw4OA.jpg",
    "alt": "Smart grocery app UI/UX design",
    "label": "UI/UX · Mobile App",
    "title": "Smart Grocery App",
    "detail": {
      "category": "UI/UX · Mobile App",
      "title": "Smart Grocery App",
      "intro": "A minimal grocery app interface designed to make everyday shopping feel quick and easy to use.",
      "problem": "Grocery shoppers need to find everyday items and move through a mobile shopping experience without unnecessary friction.",
      "solution": "The app uses a clean, user-friendly interface and straightforward product browsing to keep common shopping tasks easy to follow.",
      "role": "Mobile UX, user flows, wireframing, UI design and interaction design.",
      "tools": "Figma · UI/UX · Mobile app design",
      "behance": "https://www.behance.net/gallery/221085673/Smart-Grocery-App-Minimal-User-Friendly-UIUX?platform=direct",
      "image": "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/f4c0c7221085673.Y3JvcCwxMjgwLDEwMDEsMCw4OA.jpg"
    }
  },
  {
    "key": "jam",
    "categories": [
      "graphic",
      "campaign"
    ],
    "href": "https://www.behance.net/gallery/247812287/Premium-Jam-Brand-Campaign?platform=direct",
    "image": "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/b0c9c2247812287.Y3JvcCwyODc2LDIyNTAsNjQsMA.png",
    "alt": "Premium jam brand campaign",
    "label": "Graphic Design · Campaign",
    "title": "Premium Jam Brand Campaign",
    "detail": {
      "category": "Graphic Design · Campaign",
      "title": "Premium Jam Brand Campaign",
      "intro": "A premium jam campaign that pairs rich color and product presentation to communicate freshness and quality.",
      "problem": "The campaign needed to make the jam feel high quality while clearly drawing attention to its natural ingredients and freshness.",
      "solution": "Rich colors, product visualization and brand storytelling create an appetizing, polished campaign presentation.",
      "role": "Campaign concept, art direction, product visualization, graphic design and campaign layouts.",
      "tools": "Photoshop · Product visualization · Branding · Campaign design",
      "behance": "https://www.behance.net/gallery/247812287/Premium-Jam-Brand-Campaign?platform=direct",
      "image": "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/b0c9c2247812287.Y3JvcCwyODc2LDIyNTAsNjQsMA.png"
    }
  },
  {
    "key": "uaeTax",
    "categories": [
      "graphic",
      "campaign"
    ],
    "href": "https://www.behance.net/gallery/222181049/UAE-Tax-Updates-2024-Informative-Digital-Design?platform=direct",
    "image": "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/898d20222181049.Y3JvcCw1NjEsNDM4LDEyMywxMTM.png",
    "alt": "UAE Tax Updates 2024 informative digital design",
    "label": "Graphic Design · Campaign",
    "title": "UAE Tax Updates 2024",
    "detail": {
      "category": "Graphic Design · Campaign",
      "title": "UAE Tax Updates 2024",
      "intro": "An informative digital design project presenting UAE tax updates for 2024 in a clear visual format.",
      "problem": "Tax updates can be information-dense, making important details difficult to scan and understand in a digital format.",
      "solution": "A structured information layout and clear visual hierarchy help make the updates easier to read and navigate.",
      "role": "Information design, content layout, typography, graphic design and digital artwork.",
      "tools": "Photoshop · Graphic design · Informative digital design",
      "behance": "https://www.behance.net/gallery/222181049/UAE-Tax-Updates-2024-Informative-Digital-Design?platform=direct",
      "image": "https://mir-s3-cdn-cf.behance.net/projects/max_808_webp/898d20222181049.Y3JvcCw1NjEsNDM4LDEyMywxMTM.png"
    }
  },
  {
    "key": "bookCatalogue",
    "categories": [
      "graphic",
      "branding"
    ],
    "href": "https://www.behance.net/gallery/227209635/Book-Catalogue-Cover-Designs?platform=direct",
    "image": "https://mir-s3-cdn-cf.behance.net/project_modules/hd_webp/4e7911227209635.683c305984559.png",
    "alt": "Book catalogue cover design",
    "label": "Graphic Design · Branding",
    "title": "Book Catalogue Cover Designs",
    "detail": {
      "category": "Graphic Design · Branding",
      "title": "Book Catalogue Cover Designs",
      "intro": "A collection of book cover designs made to give catalogue titles distinctive, memorable visual identities.",
      "problem": "Each book needs a cover that clearly expresses its tone and draws attention while remaining readable as part of a catalogue.",
      "solution": "The covers use focused typography, simple graphic elements and title-specific layouts to create a clear visual presence for each book.",
      "role": "Book-cover design, visual direction, typography, layout and catalogue presentation.",
      "tools": "Photoshop · Book cover design · Editorial graphics",
      "behance": "https://www.behance.net/gallery/227209635/Book-Catalogue-Cover-Designs?platform=direct",
      "image": "https://mir-s3-cdn-cf.behance.net/project_modules/hd_webp/4e7911227209635.683c305984559.png"
    }
  },
  {
    "key": "footwear",
    "categories": [
      "uiux"
    ],
    "href": "https://www.behance.net/gallery/218520497/UIUX-design-for-a-footwear-website?platform=direct",
    "image": "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/e6dd28218520497.67a2d99965d72.jpg",
    "alt": "Footwear e-commerce website UI/UX design",
    "label": "UI/UX · Web Design",
    "title": "Footwear Website Design",
    "detail": {
      "category": "UI/UX · Web Design",
      "title": "UI/UX Design for a Footwear Website",
      "intro": "A footwear e-commerce website concept designed to make browsing products and discovering new styles feel clear and engaging.",
      "problem": "Shoppers need to explore footwear options and understand product details without losing their way in the shopping experience.",
      "solution": "A structured storefront pairs product-led layouts with clear navigation and focused product information to support browsing.",
      "role": "Website UX, page structure, product-page UI, visual design and responsive web layouts.",
      "tools": "Figma · UI/UX · E-commerce web design",
      "behance": "https://www.behance.net/gallery/218520497/UIUX-design-for-a-footwear-website?platform=direct",
      "image": "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/e6dd28218520497.67a2d99965d72.jpg"
    }
  },
  {
    "key": "journey",
    "categories": [
      "graphic",
      "campaign"
    ],
    "href": "https://www.behance.net/gallery/233223769/Journey-of-the-Future-?platform=direct",
    "image": "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9e9697233223769.68abfd9a7b1c7.png",
    "alt": "Journey of the Future travel campaign design",
    "label": "Graphic Design · Campaign",
    "title": "Journey of the Future",
    "detail": {
      "category": "Graphic Design · Campaign",
      "title": "Journey of the Future",
      "intro": "A travel-focused visual campaign presenting a future-facing journey through digital and social design.",
      "problem": "The concept needs to communicate a travel experience and its key information in a way that feels inviting and easy to understand.",
      "solution": "Travel imagery, clear content hierarchy and prominent Arabic typography bring the message together in a cohesive campaign visual.",
      "role": "Campaign concept, art direction, graphic design, Arabic typography and final artwork.",
      "tools": "Photoshop · Campaign design · Arabic typography",
      "behance": "https://www.behance.net/gallery/233223769/Journey-of-the-Future-?platform=direct",
      "image": "https://mir-s3-cdn-cf.behance.net/project_modules/1400_webp/9e9697233223769.68abfd9a7b1c7.png"
    }
  },
  {
    "key": "elevateSip",
    "categories": [
      "graphic",
      "campaign"
    ],
    "href": "https://www.behance.net/gallery/212439277/Elevate-Your-Sip-Beverage-Can-Design-with-a-View?platform=direct",
    "image": "https://mir-s3-cdn-cf.behance.net/project_modules/hd_webp/24349d212439277.6734dcfb31ae6.png",
    "alt": "Elevate Your Sip beverage can design",
    "label": "Graphic Design · Packaging",
    "title": "Elevate Your Sip",
    "detail": {
      "category": "Graphic Design · Packaging",
      "title": "Elevate Your Sip: Beverage Can Design with a View",
      "intro": "A beverage can design concept pairing a refreshing product with an outdoor, nature-inspired setting.",
      "problem": "The beverage design needs to stand out while communicating a fresh, enjoyable product experience.",
      "solution": "A bold can presentation, vivid color and a scenic art direction create a distinctive product-focused visual.",
      "role": "Packaging concept, product visualization, art direction and final advertising artwork.",
      "tools": "Photoshop · Beverage packaging · Product visualization",
      "behance": "https://www.behance.net/gallery/212439277/Elevate-Your-Sip-Beverage-Can-Design-with-a-View?platform=direct",
      "image": "https://mir-s3-cdn-cf.behance.net/project_modules/hd_webp/24349d212439277.6734dcfb31ae6.png"
    }
  },
  {
    "key": "foodAd",
    "categories": [
      "graphic",
      "campaign"
    ],
    "href": "https://www.behance.net/gallery/211181607/A-food-adverstising-desgin-",
    "image": "https://mir-s3-cdn-cf.behance.net/project_modules/hd_webp/9dd9d5211181607.671e869dafb0c.png",
    "alt": "Barbecue platter food advertisement design",
    "label": "Graphic Design · Food Advertising",
    "title": "Food Advertisement Design",
    "detail": {
      "category": "Graphic Design · Campaign",
      "title": "Food Advertisement Design",
      "intro": "A promotional food advertisement built around an appetizing barbecue platter and a clear limited-time offer.",
      "problem": "The promotion needs to make the food the visual focus while ensuring the offer is immediately easy to notice.",
      "solution": "A bold food composition, rich color and prominent offer placement create an eye-catching promotional layout.",
      "role": "Food art direction, product composition, offer layout, typography and advertising design.",
      "tools": "Photoshop · Food advertising · Promotional design",
      "behance": "https://www.behance.net/gallery/211181607/A-food-adverstising-desgin-",
      "image": "https://mir-s3-cdn-cf.behance.net/project_modules/hd_webp/9dd9d5211181607.671e869dafb0c.png"
    }
  },
  {
    "key": "documentApp",
    "categories": [
      "uiux"
    ],
    "href": "https://www.behance.net/gallery/212436939/Minimalist-App-UI-Design-for-Document-Management",
    "image": "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a4e6e7212436939.6734d59a674aa.jpg",
    "alt": "Minimalist document management app UI design",
    "label": "UI/UX · Mobile App",
    "title": "Document Management App",
    "detail": {
      "category": "UI/UX · Mobile App",
      "title": "Minimalist App UI Design for Document Management",
      "intro": "A minimalist mobile app interface concept for organizing and managing documents.",
      "problem": "People need to locate and manage their documents quickly, without a cluttered interface getting in the way.",
      "solution": "A focused app layout groups document tools into clear, easy-to-scan screens with a restrained visual system.",
      "role": "Mobile app structure, user flows, wireframing, UI design and interaction details.",
      "tools": "Figma · UI/UX · Mobile app design",
      "behance": "https://www.behance.net/gallery/212436939/Minimalist-App-UI-Design-for-Document-Management",
      "image": "https://mir-s3-cdn-cf.behance.net/project_modules/max_1200_webp/a4e6e7212436939.6734d59a674aa.jpg"
    }
  }
];
