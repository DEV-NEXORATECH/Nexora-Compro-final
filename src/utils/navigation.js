import { useState, useEffect } from "react";
import navItems from "../data/navItems";

export function getCurrentPage() {
  const route = window.location.pathname.replace(/^\/+|\/+$/g, "");
  if (!route || route === "home") return "home";
  return navItems.some((item) => item.path === route) ? route : "home";
}

export function navigateTo(page) {
  const item = navItems.find((navItem) => navItem.path === page) || navItems[0];
  if (window.location.pathname !== item.url) {
    window.history.pushState({ page: item.path }, "", item.url);
  }
  window.dispatchEvent(new Event("popstate"));
}

export function usePageRoute() {
  const [page, setPage] = useState(getCurrentPage);

  useEffect(() => {
    const handleRouteChange = () => {
      setPage(getCurrentPage());
      window.scrollTo({ top: 0, behavior: "smooth" });
    };
    window.addEventListener("popstate", handleRouteChange);
    return () => window.removeEventListener("popstate", handleRouteChange);
  }, []);

  return page;
}
