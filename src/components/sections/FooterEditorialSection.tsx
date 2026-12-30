import { Link } from "react-router-dom";
import { useSiteSettings } from "@/hooks/useSiteSettings";

export function FooterEditorialSection() {
  const { settings } = useSiteSettings();
  const left = settings.footer_ed_left || `© Nei Girão · ${new Date().getFullYear()}`;
  const right = settings.footer_ed_right || "Direction C · Editorial";

  return (
    <footer className="ed-foot">
      <div>{left}</div>
      <nav aria-label="Rodapé">
        <Link to="/sobre">Sobre</Link> · <Link to="/artigos">Artigos</Link>
      </nav>
      <div>{right}</div>
    </footer>
  );
}
