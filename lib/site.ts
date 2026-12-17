export const siteUrl = "https://casting-stone.vercel.app";

export const studio = {
  name: "Grc Artisans",
  phoneDisplay: "+91 91453 12981",
  phoneTel: "+919145312981",
  whatsapp: "https://wa.me/919145312981",
  addressLine: "Bicholim, Goa 403504, India",
  locality: "Bicholim",
  region: "Goa",
  postalCode: "403504",
  country: "IN",
};

export const heroAlt = "White facade with columns, arched openings, cornice, and lattice panels";

export type Service = {
  slug: string;
  name: string;
  body: string;
  image: string | null;
  alt: string;
  title: string;
  description: string;
};

export const services: Service[] = [
  {
    slug: "cornice",
    name: "GRC Cornice & Moulding",
    body: "Elegant, lightweight exterior mouldings that add monumental character to rooflines and facades without structural strain.",
    image: "/cornice.jpg",
    alt: "White GRC cornice and moulding profiles",
    title: "GRC Cornice and Moulding in Bicholim, Goa | Grc Artisans",
    description:
      "GRC cornice and moulding from Bicholim, Goa. Lightweight exterior mouldings for rooflines and facades, designed and installed by Grc Artisans.",
  },
  {
    slug: "screens",
    name: "GRC Screens & Panels",
    body: "Intricate, custom-patterned geometric and organic jali screens providing privacy, shade, and stunning shadow play.",
    image: "/screen.jpg",
    alt: "Geometric GRC jali screens",
    title: "GRC Screens and Jali in Bicholim, Goa | Grc Artisans",
    description:
      "GRC screens and jali panels from Bicholim, Goa. Custom geometric and organic patterns for privacy and shade, cast by Grc Artisans.",
  },
  {
    slug: "cladding",
    name: "GRC Cladding",
    body: "Large-format, durable architectural panels offering seamless finishes, weather resistance, and supreme thermal performance.",
    image: "/project2.jpg.jpeg",
    alt: "Panelled concrete facade of a multi-storey building",
    title: "GRC Cladding in Bicholim, Goa | Grc Artisans",
    description:
      "GRC cladding from Bicholim, Goa. Large-format architectural panels with a seamless, weather-resistant finish, cast by Grc Artisans.",
  },
  {
    slug: "columns",
    name: "GRC Columns, Capitals & Bases",
    body: "Classical and contemporary column enclosures crafted to exact proportions, elevating entryway and portico aesthetics.",
    image: "/column.jpg",
    alt: "Classical and plain GRC columns, capitals and bases",
    title: "GRC Columns, Capitals and Bases in Bicholim, Goa | Grc Artisans",
    description:
      "GRC columns, capitals, and bases from Bicholim, Goa. Classical and contemporary column enclosures, made by Grc Artisans.",
  },
  {
    slug: "custom",
    name: "Custom GRC Elements",
    body: "Bespoke planters, seating, domes, and sculptural elements brought to life from your architect's unique vision.",
    image: "/project1.jpg.jpeg",
    alt: "Villa facade with columns, cornices and jali panels",
    title: "Custom GRC Elements in Bicholim, Goa | Grc Artisans",
    description:
      "Custom GRC elements from Bicholim, Goa. Planters, seating, domes, and sculptural pieces cast from the architect's design by Grc Artisans.",
  },
  {
    slug: "covers",
    name: "GRC AC & Duct Covers",
    body: "Discreet, breathable architectural enclosures designed to conceal utilities while seamlessly blending into the exterior facade.",
    image: null,
    alt: heroAlt,
    title: "GRC AC and Duct Covers in Bicholim, Goa | Grc Artisans",
    description:
      "GRC AC and duct covers from Bicholim, Goa. Breathable enclosures that conceal utilities on the facade, made by Grc Artisans.",
  },
];

const bySlug = (slug: string) => {
  const service = services.find((item) => item.slug === slug);
  if (!service) throw new Error(slug);
  return service;
};

export const menuServices = ["cornice", "cladding", "screens", "columns", "covers", "custom"].map(bySlug);
export const tileServices = ["cornice", "screens", "cladding", "columns", "custom"].map(bySlug);

export const tileHover: Record<string, { rest: string; hover: string }> = {
  cornice: { rest: "/cornice-line.jpg", hover: "/cornice-photo.jpg" },
  screens: { rest: "/screen-line.jpg", hover: "/screen-photo.jpg" },
  cladding: { rest: "/cladding-line.jpg", hover: "/cladding-photo.jpg" },
  columns: { rest: "/column-line.jpg", hover: "/column-photo.jpg" },
};

export const slides = [
  { src: "/hero.jpg", alt: heroAlt },
  { src: "/cornice.jpg", alt: "White GRC cornice and moulding profiles" },
  { src: "/screen.jpg", alt: "Geometric GRC jali screens" },
  { src: "/column.jpg", alt: "Classical and plain GRC columns, capitals and bases" },
  { src: "/project4.jpg.jpeg", alt: "Residential Villa" },
];

export const projects = [
  {
    id: "villa",
    kicker: "Selected Work",
    title: "Residential Villa",
    image: "/project4.jpg.jpeg",
    alt: "Residential Villa",
  },
  {
    id: "resort",
    kicker: "Hospitality",
    title: "Boutique Resort — North Goa",
    image: "/project5.jpg.jpeg",
    alt: "Boutique Resort, North Goa",
  },
  {
    id: "doha",
    kicker: "Commercial",
    title: "Heritage Restoration — Doha",
    image: "/project3.jpg.jpeg",
    alt: "Heritage Restoration, Doha",
  },
];

export const nav = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services", services: true },
  { href: "/contact", label: "Get in Touch" },
  { href: "/faq", label: "FAQ" },
  { href: "/about", label: "About Us" },
];

export const searchPages: [string, string, string][] = [
  ["Home", "/", "Where Architecture Becomes Art"],
  ["Services", "/services", "Comprehensive GFRC Services"],
  ...menuServices.map((service) => [service.name, `/services/${service.slug}`, service.body] as [string, string, string]),
  ["FAQ", "/faq", "GFRC questions Bicholim Goa process warranty"],
  ["About Us", "/about", "Craftsmanship Bicholim Goa"],
  ["Get in Touch", "/contact", "Phone enquiry WhatsApp Bicholim"],
  ["Portfolio", "/portfolio", "Recent Projects Residential Villa Boutique Resort Heritage Restoration"],
];

export const faqs: { q: string; a: string }[] = [
  {
    q: "What does Grc Artisans offer?",
    a: "Premium full-service Glass Fibre Reinforced Concrete (GFRC) design, casting, and installation for luxury residential and commercial projects across Goa and India.",
  },
  {
    q: "Which GRC families are made here?",
    a: "GRC Cladding, Cornice & Moulding, Screens & Jali, Columns & Capitals, AC & Duct Covers, and custom elements, from design to install.",
  },
  {
    q: "What is GRC cornice and moulding?",
    a: "Elegant, lightweight exterior mouldings that add monumental character to rooflines and facades without structural strain.",
  },
  {
    q: "What is GRC cladding?",
    a: "Large-format, durable architectural panels offering seamless finishes, weather resistance, and supreme thermal performance.",
  },
  {
    q: "What are GRC screens and panels?",
    a: "Intricate, custom-patterned geometric and organic jali screens providing privacy, shade, and stunning shadow play.",
  },
  {
    q: "What are GRC columns, capitals and bases?",
    a: "Classical and contemporary column enclosures crafted to exact proportions, elevating entryway and portico aesthetics.",
  },
  {
    q: "What are GRC AC and duct covers?",
    a: "Discreet, breathable architectural enclosures designed to conceal utilities while seamlessly blending into the exterior facade.",
  },
  {
    q: "What custom GRC elements can be cast?",
    a: "Bespoke planters, seating, domes, and sculptural elements brought to life from your architect's unique vision.",
  },
  {
    q: "Where is the studio, and how do I reach it?",
    a: "Bicholim, Goa 403504, India. Call +91 91453 12981, or use WhatsApp on the same number.",
  },
  {
    q: "How does a project run?",
    a: "Consultation: reviewing architectural drawings and material requirements. Design & Quote: shop drawings, technical submittals, and exact costing. Casting: precision mold-making and controlled factory production in Goa. Installation: site fixing by our own specialized teams for perfect alignment. Handover: final inspection, snagging, and issuing the 5-year quality warranty.",
  },
  {
    q: "What stands behind the work?",
    a: "A 5-year warranty, standing confidently behind the structural integrity of our craft. End-to-end service runs from precise 3D modeling to flawless site installation.",
  },
  {
    q: "Where has this work been done?",
    a: "With a foundation of over a decade of specialized GFRC experience and more than 100 successfully completed prestige projects in Qatar, Grc Artisans brings international standards of architectural detailing to Goa, India.",
  },
];

export const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  "@id": `${siteUrl}/#studio`,
  name: studio.name,
  url: `${siteUrl}/`,
  image: `${siteUrl}/grc-artisans-logo.png`,
  telephone: studio.phoneTel,
  address: {
    "@type": "PostalAddress",
    addressLocality: studio.locality,
    addressRegion: studio.region,
    postalCode: studio.postalCode,
    addressCountry: studio.country,
  },
  description: "Full-service GFRC architectural design and installation studio based in Bicholim, Goa.",
};
