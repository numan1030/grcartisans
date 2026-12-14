export function PageHero({ title, archive = false }: { title: string; archive?: boolean }) {
  return (
    <header className={archive ? "page-hero archive" : "page-hero"}>
      <div className="wrap">
        <h1>{title}</h1>
      </div>
    </header>
  );
}
