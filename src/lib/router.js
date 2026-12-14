import { useEffect, useState } from "react";

/**
 * Lightweight client-side navigation helper compatible with Vercel SPA rewrites.
 */
export function navigate(path) {
  if (typeof window === "undefined") return;
  if (window.location.pathname + window.location.hash === path) return;
  window.history.pushState({}, "", path);
  window.dispatchEvent(new PopStateEvent("popstate"));

  if (!path.includes("#")) {
    window.scrollTo({ top: 0, behavior: "instant" });
  } else {
    const hash = path.split("#")[1];
    requestAnimationFrame(() => {
      const el = document.getElementById(hash);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    });
  }
}

export function usePathname() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== "undefined" ? window.location.pathname : "/"
  );

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  return pathname;
}
