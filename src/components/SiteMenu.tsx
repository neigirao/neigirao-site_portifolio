import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

// Same items, same names, on every inner page.
const SITE_NAV = [
  { label: "Sobre", to: "/sobre" },
  { label: "Experiência", to: "/#work" },
  { label: "Projetos", to: "/#projects" },
  { label: "Lab", to: "/lab" },
  { label: "Artigos", to: "/artigos" },
  { label: "Contato", to: "/contato" },
];

/** Hamburger for small screens; the header it sits in must be positioned. */
export function SiteMenu() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        className="site-menu-btn"
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      {open && (
        <nav className="site-menu-panel" onClick={() => setOpen(false)}>
          <Link to="/">Início</Link>
          {SITE_NAV.map((item) => (
            <Link key={item.to} to={item.to}>{item.label}</Link>
          ))}
        </nav>
      )}
    </>
  );
}

/** Navigation for the editorial header: inline on wide screens, menu on small ones. */
export function SiteNav() {
  return (
    <>
      <nav className="ed-mast-right site-nav">
        {SITE_NAV.map((item, i) => (
          <span key={item.to}>
            <Link to={item.to}>{item.label}</Link>
            {i < SITE_NAV.length - 1 && <span className="ed-sep"> ·</span>}
          </span>
        ))}
      </nav>
      <SiteMenu />
    </>
  );
}
