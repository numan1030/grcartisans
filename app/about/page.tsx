import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { pageMeta } from "@/lib/metadata";
import { heroAlt, studio } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "About the GFRC Studio in Bicholim, Goa | Casting Stone Studio",
  description:
    "Casting Stone Studio is a GFRC design and installation studio in Bicholim, Goa, bringing detailing from Qatar to cornices, columns, and cladding in India.",
  path: "/about",
  image: "/hero.jpg",
  alt: heroAlt,
});

const features = [
  ["End-to-End Service", "From precise 3D modeling to flawless site installation."],
  ["On-Time Delivery", "Meticulous project management and production schedules."],
  ["Quality Guaranteed", "Sourcing only the highest grade aggregates and glass fibers."],
  ["5-Year Warranty", "Standing confidently behind the structural integrity of our craft."],
];

const reasons = [
  ["Full Project Ownership", "We don't just supply; we manage the entire lifecycle from workshop design detailing to final flawless site installation."],
  ["International Standards", "Bringing strict Middle-Eastern contracting precision, quality control, and safety compliance to the Indian luxury market."],
  ["Coastal Expertise", "Specially formulated alkali-resistant mixes engineered to withstand Goa's high humidity, monsoon rain, and saline sea breezes."],
  ["Competitive Pricing", "A streamlined local manufacturing facility in Bicholim ensures premium quality output without inflated imported logistics costs."],
];

const steps = [
  ["Consultation", "Reviewing architectural drawings and material requirements."],
  ["Design & Quote", "Providing shop drawings, technical submittals, and exact costing."],
  ["Casting", "Precision mold-making and controlled factory production in Goa."],
  ["Installation", "Expert site fixing by our own specialized teams for perfect alignment."],
  ["Handover", "Final inspection, snagging, and issuing the 5-year quality warranty."],
];

export default function AboutPage() {
  return (
    <main id="content">
      <PageHero title="About Us" />
      <div className="wrap stack">
        <h2>Craftsmanship Built on a Decade of Expertise</h2>
        <p className="mastery">10+ Years of Mastery</p>
        <p>With a foundation of over a decade of specialized GFRC experience and more than 100 successfully completed prestige projects in Qatar, Casting Stone Studio brings international standards of architectural detailing to Goa, India. We approach every cornice, column, and cladding panel not merely as contractors, but as dedicated artisans partnering with visionary architects and discerning homeowners.</p>
        <ul className="facts">
          <li><strong>10+</strong> Years Experience</li>
          <li><strong>100+</strong> Projects</li>
          <li><strong>2</strong> Countries</li>
        </ul>
        <div className="quad">
          {features.map(([title, body]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
        <p className="page-links">{studio.addressLine} · <a href={`tel:${studio.phoneTel}`}>{studio.phoneDisplay}</a></p>
      </div>
      <div className="wrap stack">
        <h2>Why Choose Casting Stone</h2>
        <div className="quad">
          {reasons.map(([title, body]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </div>
      <div className="wrap stack">
        <h2>Our Five-Step Process</h2>
        <div className="steps">
          {steps.map(([title, body]) => (
            <article key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
