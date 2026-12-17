import Link from "next/link";
import { tileHover, tileServices, type Service } from "@/lib/site";

function Tile({ service }: { service: Service }) {
  const pair = tileHover[service.slug];
  return (
    <Link className="tile" href={`/services/${service.slug}`}>
      <img src={pair?.rest ?? service.image ?? ""} alt={service.alt} />
      {pair ? <img className="tile-photo" src={pair.hover} alt="" /> : null}
      <span>{service.name}</span>
    </Link>
  );
}

export function Tiles({ plain = false }: { plain?: boolean }) {
  const first = tileServices.slice(0, 3);
  const second = tileServices.slice(3);
  return (
    <div className={plain ? "tiles wrap tiles-plain" : "tiles wrap"} id={plain ? undefined : "families"}>
      <div className="tile-row">
        {first.map((service) => (
          <Tile key={service.slug} service={service} />
        ))}
      </div>
      <div className="tile-row short">
        {second.map((service) => (
          <Tile key={service.slug} service={service} />
        ))}
      </div>
    </div>
  );
}
