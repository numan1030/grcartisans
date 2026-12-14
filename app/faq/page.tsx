import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { pageMeta } from "@/lib/metadata";
import { faqs, heroAlt } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "GFRC FAQ for the Bicholim, Goa Studio | Casting Stone Studio",
  description:
    "Answers from Casting Stone Studio in Bicholim, Goa: GFRC services, the five-step process, the studio address, and +91 91453 12981.",
  path: "/faq",
  image: "/hero.jpg",
  alt: heroAlt,
});

export default function FaqPage() {
  return (
    <main id="content">
      <PageHero title="FAQ" />
      <div className="faq">
        {faqs.map((item, index) => (
          <details className="faq-item" key={item.q} open={index === 0}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </main>
  );
}
