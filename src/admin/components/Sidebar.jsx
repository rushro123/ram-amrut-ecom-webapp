export default function Sidebar({ pages, current }) {
  return (
    <nav className="adm-nav" aria-label="Admin">
      <strong>[Brand Name]</strong>
      {pages.map((p) => (
        <a key={p} href={`#${p}`} aria-current={p === current ? "page" : undefined}>{p}</a>
      ))}
    </nav>
  );
}
