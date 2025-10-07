import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

type Tab = { label: string; path?: string; externalUrl?: string };

const level1Tabs: Tab[] = [
  { label: "Home", path: "/" },
  { label: "News", path: "/news" },
  { label: "Videos", path: "/youtube" },
  { label: "SPFC", externalUrl: "https://stretfordpaddockfc.com/" }, // external link
];

const level2Tabs: Tab[] = [
  { label: "Ratings", path: "/player-ratings" },
  { label: "My XI", path: "/pick-your-xi" },
  { label: "Predictions", path: "/predict" },
  { label: "Leaderboard", path: "/leaderboard" },
];

function Row({
  tabs,
  small = false,
}: {
  tabs: Tab[];
  small?: boolean;
}) {
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const base =
    (small
      ? "px-3 py-1 text-xs"
      : "px-3 py-2 text-sm") +
    " relative font-semibold text-[#EAEAEA] hover:text-white/90 shrink-0";

  const activeUnderline =
    "after:absolute after:left-0 after:right-0 after:-bottom-[2px] after:h-[2px] after:bg-[#C8102E]";

  return (
    <nav className="w-full bg-black/80">
      {/* IMPORTANT: flex-nowrap + whitespace-nowrap + overflow-x-auto keeps it one line on mobile */}
      <div className="mx-auto max-w-5xl flex flex-nowrap items-center gap-3 overflow-x-auto whitespace-nowrap no-scrollbar px-3">
        {tabs.map((t) => {
          const isInternal = !!t.path;

          if (!isInternal && t.externalUrl) {
            return (
              <a
                key={t.externalUrl}
                href={t.externalUrl}
                target="_blank"
                rel="noreferrer"
                className={base}
              >
                {t.label}
              </a>
            );
          }

          const active =
            t.path === "/"
              ? pathname === "/"
              : pathname.startsWith(t.path || "");

          return (
            <button
              key={t.path}
              onClick={() => navigate(t.path!)}
              className={`${base} ${active ? activeUnderline : ""}`}
            >
              {t.label}
            </button>
          );
        })}
      </div>
    </nav>
  );
}

export default function TopNavTabs() {
  return (
    <div className="w-full border-b border-[#222]">
      <Row tabs={level1Tabs} />
      {/* smaller buttons so this row always fits in one line with horizontal scroll */}
      <Row tabs={level2Tabs} small />
    </div>
  );
}
