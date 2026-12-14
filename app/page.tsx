import type { Metadata } from "next";
import Link from "next/link";
import { Pill } from "@/components/pill";
import { Stage } from "@/components/stage";
import { Tiles } from "@/components/tiles";
import { pageMeta } from "@/lib/metadata";
import { heroAlt, projects } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "GFRC Studio in Bicholim, Goa | Casting Stone Studio",
  description:
    "Glass fibre reinforced concrete design, casting, and installation in Bicholim, Goa. Cladding, cornices, screens, columns, and custom elements.",
  path: "/",
  image: "/hero.jpg",
  alt: heroAlt,
});

export default function HomePage() {
  return (
    <main id="content">
      <Stage />
      <Tiles />
      <div className="section-row">
        <h2>Recent Projects</h2>
        <Pill href="/portfolio">View Our Work</Pill>
      </div>
      <section className="news" aria-label="Recent Projects">
        <ul className="news-grid">
          {projects.map((project) => (
            <li className="story" key={project.id}>
              <Link href={`/portfolio#${project.id}`}>
                <img src={project.image} alt={project.alt} />
              </Link>
              <Link className="story-kicker" href="/portfolio">{project.kicker}</Link>
              <h3>
                <Link href={`/portfolio#${project.id}`}>{project.title}</Link>
              </h3>
              <Link className="more" href={`/portfolio#${project.id}`}>Read more</Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
