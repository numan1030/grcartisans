import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/page-hero";
import { Pill } from "@/components/pill";
import { pageMeta } from "@/lib/metadata";
import { heroAlt, menuServices } from "@/lib/site";

export function generateStaticParams() {
  return menuServices.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = menuServices.find((item) => item.slug === slug);
  if (!service) return {};
  return pageMeta({
    title: service.title,
    description: service.description,
    path: `/services/${service.slug}`,
    image: service.image ?? "/hero.jpg",
    alt: service.image ? service.alt : heroAlt,
  });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = menuServices.find((item) => item.slug === slug);
  if (!service) notFound();

  return (
    <main id="content">
      <PageHero title={service.name} archive />
      {service.image ? <img className="family-cover" src={service.image} alt={service.alt} /> : null}
      <div className="narrow prose">
        <p>{service.body}</p>
        <p><Pill href="/contact">Start Your Project</Pill></p>
        <p className="page-links"><Link href="/services">All services</Link></p>
      </div>
    </main>
  );
}
