import { Link } from "react-router-dom";

/** Shown when the data could not be fetched, which is not the same as "it does not exist". */
export function LoadError({ full = false }: { full?: boolean }) {
  return (
    <div role="alert" className={`load-error${full ? " ed-root load-error-full" : ""}`}>
      <p>Não foi possível carregar o conteúdo.</p>
      <button type="button" className="pp-btn pp-btn-sec" onClick={() => window.location.reload()}>
        Tentar novamente
      </button>
      {full && <Link to="/">Voltar ao início</Link>}
    </div>
  );
}
