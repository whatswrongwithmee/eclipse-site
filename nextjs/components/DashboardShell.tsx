import { Sidebar } from "./Sidebar";
import { TopBar } from "./TopBar";

export function DashboardShell({
  children,
  rail,
}: {
  children: React.ReactNode;
  rail?: React.ReactNode;
}) {
  // On mobile (< md) the layout collapses to one column. The sidebar is hidden
  // and surfaced via the burger button in the TopBar.
  const cols = rail
    ? "md:grid-cols-[248px_1fr_320px]"
    : "md:grid-cols-[248px_1fr]";
  return (
    <div className={`grid grid-cols-1 ${cols} items-start gap-3 md:gap-4 px-4 md:px-6 pt-4 pb-6 max-w-[1536px] mx-auto`}>
      <TopBar />
      <div className="hidden md:block">
        <Sidebar />
      </div>
      <main className="flex flex-col gap-3 md:gap-4 min-w-0">{children}</main>
      {rail ? <aside aria-label="Account" className="flex flex-col gap-4 self-start overflow-visible">{rail}</aside> : null}
    </div>
  );
}
