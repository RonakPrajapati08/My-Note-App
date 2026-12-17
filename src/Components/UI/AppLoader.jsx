const DOC_ICON =
  "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z";

// ─── AppLoader ────────────────────────────────────────────────────────────────
export function AppLoader() {
  return (
    <div
      className="min-h-screen flex items-center justify-center bg-canvas"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-5">
        <div className="relative">
          <div className="w-14 h-14 rounded-2xl bg-brand-600 grid place-items-center shadow-pop shadow-brand-600/30">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d={DOC_ICON} />
            </svg>
          </div>
          <span className="absolute -inset-2 rounded-3xl border-2 border-brand-500/30 border-t-brand-600 animate-spin" />
        </div>
        <div className="text-center">
          <h2 className="text-lg font-extrabold text-slate-900 tracking-tight">Noteflow</h2>
          <p className="text-sm text-slate-500 mt-0.5">Loading your workspace…</p>
        </div>
      </div>
    </div>
  );
}

// ─── SkeletonCard ─────────────────────────────────────────────────────────────
export function SkeletonCard({ dark }) {
  const bg = dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200";
  const line = dark ? "bg-slate-800" : "bg-slate-200";

  return (
    <div className={`${bg} border rounded-2xl p-5 min-h-[176px] animate-pulse`}>
      <div className={`h-4 ${line} rounded-full w-3/4 mb-4`} />
      <div className={`h-3 ${line} rounded-full w-full mb-2.5`} />
      <div className={`h-3 ${line} rounded-full w-5/6 mb-2.5`} />
      <div className={`h-3 ${line} rounded-full w-2/3 mb-6`} />
      <div className="flex gap-2">
        <div className={`h-5 w-14 ${line} rounded-full`} />
        <div className={`h-5 w-14 ${line} rounded-full`} />
      </div>
    </div>
  );
}

// ─── EmptyState ───────────────────────────────────────────────────────────────
export function EmptyState({ onAdd, dark }) {
  return (
    <div
      className={`flex flex-col items-center justify-center py-20 px-6 text-center rounded-3xl border border-dashed ${
        dark ? "border-slate-700 bg-slate-900/40" : "border-slate-300 bg-white/60"
      }`}
    >
      <div className="w-16 h-16 rounded-2xl bg-brand-50 dark:bg-brand-900/30 grid place-items-center mb-5">
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" className="stroke-brand-600" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
          <path d={DOC_ICON} />
        </svg>
      </div>
      <h3 className={`text-xl font-bold tracking-tight mb-2 ${dark ? "text-white" : "text-slate-900"}`}>
        Nothing here yet
      </h3>
      <p className={`text-sm max-w-sm leading-6 mb-7 ${dark ? "text-slate-400" : "text-slate-600"}`}>
        Capture ideas, tasks and everything in between. Create your first note and it will show up here.
      </p>
      <button
        onClick={onAdd}
        className="inline-flex items-center gap-2 h-11 px-5 bg-brand-600 hover:bg-brand-700 text-white text-sm font-semibold rounded-xl transition-all shadow-sm shadow-brand-600/30 active:scale-[0.98]"
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 4v16m8-8H4" />
        </svg>
        Create your first note
      </button>
    </div>
  );
}

export default AppLoader;
