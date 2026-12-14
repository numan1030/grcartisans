import Link from "next/link";
import { PageHero } from "@/components/page-hero";

export default function NotFound() {
  return (
    <main id="content">
      <PageHero title="Page not found" />
      <div className="narrow prose">
        <p className="page-links"><Link href="/">Home</Link></p>
      </div>
    </main>
  );
}
