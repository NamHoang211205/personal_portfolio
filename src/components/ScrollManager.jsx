import { useEffect } from "react";
import { useLocation } from "react-router";

// Scrolls to the top on page change, or to the #hash target when present
// (e.g. navigating to "/#contact" from another page).
export const ScrollManager = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1));
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
};
