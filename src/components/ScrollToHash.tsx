import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) return;

    // Lazy sections and async data move the target, so keep realigning until the user takes over.
    let lastTop: number | undefined;
    const align = () => {
      const el = document.getElementById(hash.slice(1));
      if (!el) return;
      const top = Math.round(el.getBoundingClientRect().top + window.scrollY);
      if (top === lastTop) return;
      lastTop = top;
      el.scrollIntoView();
    };

    const observer = new ResizeObserver(align);
    const events = ["wheel", "touchstart", "keydown", "mousedown"];
    const stop = () => {
      observer.disconnect();
      events.forEach((e) => window.removeEventListener(e, stop));
    };

    observer.observe(document.body);
    events.forEach((e) => window.addEventListener(e, stop, { passive: true }));
    const timer = window.setTimeout(stop, 4000);

    return () => {
      window.clearTimeout(timer);
      stop();
    };
  }, [pathname, hash]);

  return null;
}
