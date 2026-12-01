import { useLocation, useNavigate } from "react-router-dom";

/**
 * Same in-page navigation as the Header: scroll when already on `/`, otherwise
 * navigate home and let Header's effect scroll once the landing page mounts.
 */
export const useScrollToSection = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (hash: string) => {
    if (location.pathname === "/") {
      document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    } else {
      navigate("/", { state: { scrollTo: hash } });
    }
  };
};
