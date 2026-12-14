import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { Pill } from "@/components/pill";
import { pageMeta } from "@/lib/metadata";
import { projects } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "GFRC Projects from Bicholim, Goa | Casting Stone Studio",
  description:
    "GFRC projects by Casting Stone Studio in Bicholim, Goa: a residential villa, a boutique resort in North Goa, and a heritage restoration in Doha.",
  path: "/portfolio",
  image: "/project4.jpg.jpeg",
  alt: "Residential Villa",
});

export default function PortfolioPage() {
  return (
    <main id="content">
      <PageHero title="Portfolio" />
      <section className="news" aria-label="Recent Projects">
        <div className="wrap"><h2>Recent Projects</h2></div>
        <ul className="news-grid">
          {projects.map((project) => (
            <li className="story" id={project.id} key={project.id}>
              <img src={project.image} alt={project.alt} />
              <a className="story-kicker" href={`#${project.id}`}>{project.kicker}</a>
              <h3>{project.title}</h3>
            </li>
          ))}
        </ul>
      </section>
      <div className="wrap prose">
        <Pill href="/contact">Start Your Project</Pill>
      </div>
    </main>
  );
}
