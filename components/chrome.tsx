"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CloseIcon, MenuIcon, SearchIcon, UpIcon } from "./icons";
import { menuServices, nav, searchPages } from "@/lib/site";

function isCurrent(href: string, path: string) {
  return href === "/" ? path === "/" : path === href;
}

export function Chrome() {
  const path = usePathname();
  const [stuck, setStuck] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    document.body.classList.toggle("home", path === "/");
    document.body.classList.toggle("page", path !== "/");
  }, [path]);

  useEffect(() => {
    const onScroll = () => {
      setStuck(window.scrollY > 8);
      setShowTop(window.scrollY > 500);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawer]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setDrawer(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const onServices = path.startsWith("/services");
  const q = query.trim().toLowerCase();
  const matches = searchPages.filter((page) => !q || `${page[0]} ${page[2]}`.toLowerCase().includes(q));

  function openSearch() {
    setDrawer(false);
    setQuery("");
    setSearchOpen(true);
  }

  return (
    <>
      <a className="skip" href="#content">Skip to content</a>
      <header className={stuck ? "bar stuck" : "bar"} id="bar">
        <div className="bar-row">
          <Link className="wordmark" href="/">
            <span className="brand-mark">
              <img src="/grc-artisans-logo.png" alt="" />
            </span>
            <span className="wordmark-name">Grc Artisans</span>
          </Link>
          <nav className="links" aria-label="Primary">
            <ul>
              {nav.map((item) =>
                item.services ? (
                  <li className="has-sub" key={item.href}>
                    <Link
                      href="/services"
                      data-nav="services"
                      aria-current={path === "/services" ? "page" : onServices ? "true" : undefined}
                    >
                      Services<span className="chev" aria-hidden="true" />
                    </Link>
                    <ul className="sub">
                      {menuServices.map((service) => (
                        <li key={service.slug}>
                          <Link href={`/services/${service.slug}`} aria-current={isCurrent(`/services/${service.slug}`, path) ? "page" : undefined}>
                            {service.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </li>
                ) : (
                  <li key={item.href}>
                    <Link href={item.href} aria-current={isCurrent(item.href, path) ? "page" : undefined}>
                      {item.label}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </nav>
          <button className="icon-btn search-open" type="button" aria-label="Search" onClick={openSearch}>
            <SearchIcon />
          </button>
          <button
            className="icon-btn nav-toggle"
            type="button"
            aria-expanded={drawer}
            aria-controls="drawer"
            onClick={() => setDrawer(true)}
          >
            <MenuIcon />
            <span className="sr">Open menu</span>
          </button>
        </div>
      </header>
      <div className={drawer ? "drawer open" : "drawer"} id="drawer" hidden={!drawer}>
        <button className="icon-btn drawer-close" type="button" aria-label="Close menu" onClick={() => setDrawer(false)}>
          <CloseIcon />
        </button>
        <button className="drawer-search" type="button" onClick={openSearch}>Search</button>
        <ul className="drawer-menu">
          {nav.map((item) =>
            item.services ? (
              <li className={servicesOpen ? "has-sub open" : "has-sub"} key={item.href}>
                <Link href="/services" data-nav="services" aria-current={path === "/services" ? "page" : onServices ? "true" : undefined} onClick={() => setDrawer(false)}>
                  Services
                </Link>
                <button
                  className="icon-btn sub-toggle"
                  type="button"
                  aria-expanded={servicesOpen}
                  aria-label="Show services"
                  onClick={() => setServicesOpen((open) => !open)}
                >
                  <span className="chev" />
                </button>
                <ul className="sub">
                  {menuServices.map((service) => (
                    <li key={service.slug}>
                      <Link href={`/services/${service.slug}`} onClick={() => setDrawer(false)}>
                        {service.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            ) : (
              <li key={item.href}>
                <Link href={item.href} aria-current={isCurrent(item.href, path) ? "page" : undefined} onClick={() => setDrawer(false)}>
                  {item.label}
                </Link>
              </li>
            ),
          )}
        </ul>
      </div>
      <div className="search-pop" hidden={!searchOpen}>
        <button className="icon-btn search-close" type="button" aria-label="Close search" onClick={() => setSearchOpen(false)}>
          <CloseIcon />
        </button>
        <form role="search" onSubmit={(event) => event.preventDefault()}>
          <label className="sr" htmlFor="search-input">Search</label>
          <input
            id="search-input"
            type="search"
            placeholder="Search"
            autoComplete="off"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </form>
        <ul className="search-results">
          {matches.length === 0 ? (
            <li className="search-empty">No matches</li>
          ) : (
            matches.map((page) => (
              <li key={page[1]}>
                <Link href={page[1]} onClick={() => setSearchOpen(false)}>{page[0]}</Link>
              </li>
            ))
          )}
        </ul>
      </div>
      <button
        className={showTop ? "to-top show" : "to-top"}
        type="button"
        aria-label="Scroll to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <UpIcon />
      </button>
    </>
  );
}
