import Link from "next/link";
import { ArrowIcon } from "./icons";

export function Pill({ href, children }: { href: string; children: string }) {
  return (
    <Link className="pill" href={href}>
      {children} <ArrowIcon />
    </Link>
  );
}
