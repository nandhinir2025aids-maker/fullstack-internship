import { useState } from "react";

const SIDEBAR_ITEMS = [
  "Dashboard",
  "Task List",
  "Pending",
  "Completed",
  "Settings",
];

function Sidebar({ activeSection, onSelectSection }) {
  const [internalActive, setInternalActive] = useState("Dashboard");
  const currentActive = activeSection ?? internalActive;

  function handleSelect(item) {
    setInternalActive(item);
    onSelectSection?.(item);
  }

  return (
    <aside className="flex flex-col rounded-2xl border border-border bg-card p-5 shadow-2xs">
      <h2 className="mb-4 px-2 text-xl font-bold text-foreground">Sidebar</h2>
      <nav className="flex flex-col gap-1.5">
        {SIDEBAR_ITEMS.map((item) => {
          const isActive = item === currentActive;
          return (
            <button
              key={item}
              type="button"
              onClick={() => handleSelect(item)}
              className={`w-full cursor-pointer rounded-lg px-3.5 py-2.5 text-left text-base transition-colors ${isActive
                ? "bg-muted font-medium text-indigo-600"
                : "font-normal text-foreground hover:bg-muted/60"
                }`}
            >
              {item}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}

export default Sidebar;