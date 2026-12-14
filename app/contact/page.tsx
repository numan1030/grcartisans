import type { Metadata } from "next";
import { EnquiryForm } from "@/components/enquiry-form";
import { PageHero } from "@/components/page-hero";
import { pageMeta } from "@/lib/metadata";
import { heroAlt, studio } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "Contact the GFRC Studio in Bicholim, Goa | Casting Stone Studio",
  description:
    "Contact Casting Stone Studio in Bicholim, Goa 403504 for GFRC cladding, cornices, screens, and custom work. Call +91 91453 12981.",
  path: "/contact",
  image: "/hero.jpg",
  alt: heroAlt,
});

export default function ContactPage() {
  return (
    <main id="content">
      <PageHero title="Get in Touch" />
      <div className="wrap contact-grid">
        <div>
          <h2>Let&apos;s Build Something Remarkable</h2>
          <p>Ready to elevate your next architectural project? Contact us to discuss your GFRC requirements, request technical specifications, or schedule a free site consultation.</p>
          <ul className="contact-list">
            <li>
              <span>Phone</span>
              <a href={`tel:${studio.phoneTel}`}>{studio.phoneDisplay}</a>
            </li>
            <li>
              <span>Location</span>
              {studio.addressLine}
            </li>
            <li>
              <span>Message</span>
              <a href={studio.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp Us</a>
            </li>
          </ul>
        </div>
        <EnquiryForm />
      </div>
    </main>
  );
}
