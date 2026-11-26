export function AnnouncementBar() {
  return (
    <div className="w-full bg-[#292019] text-[#F3EBDD] border-b border-[#F3EBDD]/10">
      <div className="mx-auto flex max-w-7xl items-center justify-center gap-3 px-4 py-2 text-center">
        <span className="font-mono-label text-[11px] uppercase tracking-[0.14em] text-[#E9CA78]">
          GOOD COFFEE STARTS HERE.
        </span>
        <span
          aria-hidden="true"
          className="hidden sm:inline-block h-1 w-1 rounded-full bg-[#F3EBDD]/40"
        />
        <span className="hidden sm:inline font-mono-label text-[10px] uppercase tracking-[0.12em] text-[#F3EBDD]/70">
          FICTIONAL PORTFOLIO CONCEPT
        </span>
      </div>
    </div>
  );
}
