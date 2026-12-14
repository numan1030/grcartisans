import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { Tiles } from "@/components/tiles";
import { pageMeta } from "@/lib/metadata";
import { menuServices } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "GFRC Services in Bicholim, Goa | Casting Stone Studio",
  description:
    "GFRC services from Bicholim, Goa: cladding, cornice and moulding, jali screens, columns, AC and duct covers, and custom elements.",
  path: "/services",
  image: "/cornice.jpg",
  alt: "White GRC cornice and moulding profiles",
});

export default function ServicesPage() {
  return (
    <main id="content">
      <PageHero title="Services" />
      <Tiles plain />
      <div className="wrap service-block">
        <h2>Comprehensive GFRC Services</h2>
        <p>Premium full-service Glass Fibre Reinforced Concrete (GFRC) design, casting, and installation for luxury residential and commercial projects across Goa and India.</p>
        <p className="offer">GRC Cladding · Cornice &amp; Moulding · Screens &amp; Jali · Columns &amp; Capitals · AC &amp; Duct Covers · Design to Install · Superior Finish</p>
        {menuServices.map((service) => (
          <article className="service-row" key={service.slug}>
            <h2><Link href={`/services/${service.slug}`}>{service.name}</Link></h2>
            <p>{service.body}</p>
          </article>
        ))}
      </div>
    </main>
  );
}
