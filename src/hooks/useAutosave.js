import { useCallback, useEffect, useRef, useState } from "react";

/**
 * Debounced, serialized auto-save.
 *  - `save(snapshot)` is called at most once at a time; edits made while a save
 *    is in flight are coalesced into exactly one follow-up save with the latest data.
 *  - Nothing is saved until `markDirty()` has been called (opening a note is free).
 *  - `flush()` resolves when everything up to now is persisted (use before closing).
 */
export default function useAutosave({ getSnapshot, save, delay = 900 }) {
  const [status, setStatus] = useState("idle"); // idle | dirty | saving | saved | error
  const [lastSaved, setLastSaved] = useState(null);
  const [error, setError] = useState("");

  const timer = useRef(null);
  const inFlight = useRef(null);
  const dirty = useRef(false);
  const getRef = useRef(getSnapshot);
  const saveRef = useRef(save);
  useEffect(() => {
    getRef.current = getSnapshot;
    saveRef.current = save;
  });

  const run = useCallback(async () => {
    if (inFlight.current) return inFlight.current; // loop below picks up newer edits
    inFlight.current = (async () => {
      try {
        while (dirty.current) {
          dirty.current = false;
          const snap = getRef.current();
          if (!snap) {
            setStatus("idle"); // nothing worth saving yet (e.g. empty new note)
            continue;
          }
          setStatus("saving");
          try {
            await saveRef.current(snap);
            setLastSaved(new Date());
            setError("");
            setStatus(dirty.current ? "dirty" : "saved");
          } catch (e) {
            console.error("Auto-save failed", e);
            dirty.current = true; // keep the data pending for retry
            setError("Couldn't save. Check your connection.");
            setStatus("error");
            throw e;
          }
        }
      } finally {
        inFlight.current = null;
      }
    })();
    return inFlight.current;
  }, []);

  const markDirty = useCallback(() => {
    dirty.current = true;
    setStatus((s) => (s === "saving" ? s : "dirty"));
    clearTimeout(timer.current);
    timer.current = setTimeout(() => run().catch(() => {}), delay);
  }, [run, delay]);

  // Save now; resolves once persisted. Rejects if the save fails.
  const flush = useCallback(async () => {
    clearTimeout(timer.current);
    if (inFlight.current) await inFlight.current.catch(() => {});
    if (dirty.current) await run();
  }, [run]);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Warn if the tab is closed while changes are unsaved.
  useEffect(() => {
    const onUnload = (e) => {
      if (dirty.current || inFlight.current) {
        e.preventDefault();
        e.returnValue = "";
      }
    };
    window.addEventListener("beforeunload", onUnload);
    return () => window.removeEventListener("beforeunload", onUnload);
  }, []);

  return { status, lastSaved, error, markDirty, flush };
}
