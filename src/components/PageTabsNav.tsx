import React from "react";
import { useLocation, Link } from "react-router-dom";

// You can put his real club site here:
const CLUB_URL = "https://stretfordpaddockfc.com/";

// We allow two kinds of tabs:
// - internal routes: { label, path }
// - external links:  { label, href }
const tabs: Array<
  { label: string; path: string } | { label: string; href: string }
> = [
  { label: "Home", path: "/" },
  { label: "News", path: "/news" },
  { label: "Videos", path: "/youtube" },
  // This used to be "🛒 Shop" with path "/shop".
  // Now it’s an external link called "Club".
  { label: "SPFC", href: https://stretfordpaddockfc.com/ },
];

export function PageTabsNav() {
  const { pathname } = useLocation();

  return (
    <nav className="flex justify-center gap-2 mt-1 mb-1">
      {tabs.map((tab) => {
        const isRoute = "path" in tab;      // internal tab?
        const isExternal = "href" in tab;   // external tab?

        const isActive =
          isRoute
            ? (tab.path === "/" ? pathname === "/" : pathname.startsWith(tab.path))
            : false;

        const buttonStyle: React.CSSProperties = isActive
          ? { marginRight: "4px", letterSpacing: "0.01em", minWidth: 0, whiteSpace: "nowrap" }
          : { marginRight: "4px", letterSpacing: "0.01em", minWidth: 0, whiteSpace: "nowrap", boxShadow: "0px 1px 2px rgba(0,0,0,0.10)" };

        const className = [
          "px-5 py-1.5 rounded-[12px] font-semibold text-base transition select-none",
          isActive ? "bg-[#C8102E] text-white shadow" : "bg-[#D1D1D1] text-[#333333] hover:bg-[#E0E0E0]",
          "hover:scale-[1.04] active:scale-95",
        ].join(" ");

        if (isExternal) {
          // @ts-expect-error - we know tab has href in this branch
          return (
            <a
              key={tab.label}
              // @ts-expect-error
              href={tab.href}
              target="_blank"
              rel="noreferrer"
              className={className}
              style={buttonStyle}
            >
              {tab.label}
            </a>
          );
        }

        // internal route
        return (
          // @ts-expect-error - we know tab has path in this branch
          <Link key={tab.path} to={tab.path} className={className} aria-current={isActive ? "page" : undefined} tabIndex={0} style={buttonStyle}>
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
}
