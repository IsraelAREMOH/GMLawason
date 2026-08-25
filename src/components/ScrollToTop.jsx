import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/** Client-side route changes don't reset scroll on their own — this does it. */
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

export default ScrollToTop;
