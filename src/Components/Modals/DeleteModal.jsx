import { useEffect, useState } from "react";

export default function DeleteModal({
  bulk = false,
  count = 0,
  archivedCount = 0,
  onConfirm,
  onCancel,
  dark,
}) {
  const [typed, setTyped] = useState("");
  const canConfirm = !bulk || typed === "DELETE";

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
          {bulk ? (
            <>
              <strong className={dark ? "text-white" : "text-slate-900"}>
                {count} note{count !== 1 ? "s" : ""}
              </strong>{" "}
              will be permanently deleted, including{" "}
              <strong className={dark ? "text-white" : "text-slate-900"}>
                {archivedCount} archived
              </strong>
              . Search and tag filters are ignored. This cannot be undone.
            </>
          ) : (
            "This note will be permanently removed. This action cannot be undone."
          )}
        </p>
        {bulk && (
          <div className="mt-4">
            <label
              htmlFor="delete-confirm"
              className={`block text-sm font-semibold mb-1.5 ${dark ? "text-slate-200" : "text-slate-700"}`}
            >
              Type <span className="font-mono text-red-600">DELETE</span> to confirm
            </label>
            <input
              id="delete-confirm"
              value={typed}
              onChange={(e) => setTyped(e.target.value)}
              autoComplete="off"
              autoFocus
              placeholder="DELETE"
              className={`w-full h-11 px-3.5 rounded-xl border font-mono text-sm outline-none focus:border-red-500 focus:ring-4 focus:ring-red-500/15 ${
                dark ? "bg-slate-800 border-slate-700 text-white" : "bg-white border-slate-300 text-slate-900"
              }`}
            />
          </div>
        )}
        <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 mt-6">
          <button
            onClick={onCancel}
            autoFocus={!bulk}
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
            disabled={!canConfirm}
            className="h-11 px-5 rounded-xl text-sm font-semibold bg-red-600 hover:bg-red-700 text-white shadow-sm shadow-red-600/30 transition-colors disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:bg-red-600"
          >
            {bulk ? `Delete ${count} note${count !== 1 ? "s" : ""}` : "Delete note"}
          </button>
        </div>
      </div>
    </div>
  );
}
