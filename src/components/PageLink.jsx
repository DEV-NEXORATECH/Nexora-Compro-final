import navItems from "../data/navItems";
import { navigateTo } from "../utils/navigation";

export default function PageLink({ page, className, children, ariaLabel }) {
  const item = navItems.find((navItem) => navItem.path === page) || navItems[0];

  return (
    <a
      className={className}
      href={item.url}
      aria-label={ariaLabel}
      onClick={(event) => {
        event.preventDefault();
        navigateTo(page);
      }}
    >
      {children}
    </a>
  );
}
