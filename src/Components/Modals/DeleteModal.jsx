import { useEffect } from "react";

export default function DeleteModal({ bulk = false, onConfirm, onCancel, dark }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onCancel();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onCancel]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm"
      onClick={onCancel}
      role="presentation"
    >
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-title"
        aria-describedby="delete-desc"
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-md rounded-2xl border p-6 shadow-pop animate-fade-in ${
          dark ? "bg-slate-900 border-slate-800" : "bg-white border-slate-200"
        }`}
      >
        <div className="w-12 h-12 rounded-xl bg-red-50 grid place-items-center mb-4">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#DC2626" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
          </svg>
        </div>
        <h3 id="delete-title" className={`text-lg font-bold tracking-tight ${dark ? "text-white" : "text-slate-900"}`}>
          {bulk ? "Delete all notes?" : "Delete this note?"}
        </h3>
        <p id="delete-desc" className={`text-sm leading-6 mt-1.5 ${dark ? "text-slate-400" : "text-slate-600"}`}>
          {bulk
            ? "Every note in this view will be permanently removed. This action cannot be undone."
            : "This note will be permanently removed. This action cannot be undone."}
        </p>
        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 mt-6">
          <button
            onClick={onCancel}
            autoFocus
            className={`h-11 px-5 rounded-xl text-sm font-semibold border transition-colors ${
              dark
                ? "border-slate-700 text-slate-200 hover:bg-slate-800"
                : "border-slate-200 text-slate-700 hover:bg-slate-50"
            }`}
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="h-11 px-5 rounded-xl text-sm font-semibold bg-red-600 hover:bg-red-700 text-white shadow-sm shadow-red-600/30 transition-colors"
          >
            {bulk ? "Delete all" : "Delete note"}
          </button>
        </div>
      </div>
    </div>
  );
}
