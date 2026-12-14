import Link from "next/link";
import { tileServices } from "@/lib/site";

export function Tiles({ plain = false }: { plain?: boolean }) {
  const first = tileServices.slice(0, 3);
  const second = tileServices.slice(3);
  return (
    <div className={plain ? "tiles wrap tiles-plain" : "tiles wrap"} id={plain ? undefined : "families"}>
      <div className="tile-row">
        {first.map((service) => (
          <Link className="tile" href={`/services/${service.slug}`} key={service.slug}>
            <img src={service.image ?? ""} alt={service.alt} />
            <span>{service.name}</span>
          </Link>
        ))}
      </div>
      <div className="tile-row short">
        {second.map((service) => (
          <Link className="tile" href={`/services/${service.slug}`} key={service.slug}>
            <img src={service.image ?? ""} alt={service.alt} />
            <span>{service.name}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
