const DOC_ICON =
  "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z";

const FEATURES = [
  "Organise notes with colour-coded tags",
  "Favourite, archive and search in seconds",
  "Synced securely across all your devices",
];

export const inputCls =
  "w-full h-12 px-4 rounded-xl bg-white border border-slate-300 text-slate-900 text-[15px] placeholder:text-slate-400 outline-none transition focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15";

export const primaryBtn =
  "w-full h-12 rounded-xl bg-brand-600 hover:bg-brand-700 text-white text-[15px] font-semibold shadow-sm shadow-brand-600/30 transition active:scale-[0.99] disabled:opacity-60 disabled:cursor-not-allowed";

export function Field({ label, htmlFor, children, hint, error }) {
  return (
    <div className="mb-4">
      <label htmlFor={htmlFor} className="block text-sm font-semibold text-slate-700 mb-1.5">
        {label}
      </label>
      {children}
      {error ? (
        <p className="text-[13px] text-red-600 mt-1.5" role="alert">{error}</p>
      ) : hint ? (
        <p className="text-[13px] text-slate-500 mt-1.5">{hint}</p>
      ) : null}
    </div>
  );
}

export default function AuthShell({ title, subtitle, loading, loadingText, children, footer }) {
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-white font-sans">
      {/* Brand panel */}
      <aside className="hidden lg:flex flex-col justify-between p-12 text-white relative overflow-hidden bg-gradient-to-br from-brand-800 via-brand-700 to-brand-500">
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute -bottom-32 -left-16 w-96 h-96 rounded-full bg-brand-300/20 blur-3xl" />
        <div className="relative flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/15 grid place-items-center ring-1 ring-white/25">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={DOC_ICON} /></svg>
          </div>
          <span className="text-xl font-extrabold tracking-tight">Noteflow</span>
        </div>

        <div className="relative max-w-md">
          <h2 className="text-4xl font-extrabold leading-tight tracking-tight">
            Your ideas, organised and always within reach.
          </h2>
          <ul className="mt-8 space-y-4">
            {FEATURES.map((f) => (
              <li key={f} className="flex items-start gap-3 text-[15px] text-white/90">
                <span className="mt-0.5 w-5 h-5 rounded-full bg-white/20 grid place-items-center shrink-0">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M5 13l4 4L19 7" /></svg>
                </span>
                {f}
              </li>
            ))}
          </ul>
        </div>

        <p className="relative text-sm text-white/70">© {new Date().getFullYear()} Noteflow</p>
      </aside>

      {/* Form panel */}
      <main className="flex items-center justify-center px-5 py-10 bg-canvas">
        <div className="relative w-full max-w-[420px] bg-white rounded-3xl border border-slate-200 shadow-card p-7 sm:p-9">
          {loading && (
            <div className="absolute inset-0 z-10 rounded-3xl bg-white/80 backdrop-blur-sm grid place-items-center" role="status">
              <div className="flex flex-col items-center gap-3">
                <div className="w-10 h-10 rounded-full border-[3px] border-brand-200 border-t-brand-600 animate-spin" />
                <p className="text-sm font-semibold text-slate-700">{loadingText}</p>
              </div>
            </div>
          )}

          <div className="lg:hidden flex items-center gap-2.5 mb-6">
            <div className="w-9 h-9 rounded-xl bg-brand-600 grid place-items-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={DOC_ICON} /></svg>
            </div>
            <span className="text-lg font-extrabold tracking-tight text-slate-900">Noteflow</span>
          </div>

          <h1 className="text-[28px] font-extrabold tracking-tight text-slate-900">{title}</h1>
          <p className="text-[15px] text-slate-600 mt-1.5 mb-7">{subtitle}</p>

          {children}

          <p className="text-center text-sm text-slate-600 mt-7">{footer}</p>
        </div>
      </main>
    </div>
  );
}
