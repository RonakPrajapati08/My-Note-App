import { useState, useEffect } from "react";
import {
  doc,
  onSnapshot,
  setDoc,
  collection,
  getDocs,
  updateDoc,
} from "firebase/firestore";
import { db } from "../../firebase";
import { tagName } from "../../utils/tags";

export default function TagForm({ user, onClose }) {
  const [tags, setTags] = useState([]);
  const [inputTag, setInputTag] = useState("");
  const [loading, setLoading] = useState(false);
  // Save stays disabled until the saved tags have loaded, so an empty list can never wipe note tags.
  const [loaded, setLoaded] = useState(false);

  // 🔥 Load existing tags
  useEffect(() => {
    if (!user) return;

    const ref = doc(db, "users", user.uid, "settings", "main");

    const unsub = onSnapshot(ref, (snap) => {
      const data = snap.data();
      if (data) {
        setTags(data.tags || []);
      }
      setLoaded(true);
    });

    return () => unsub();
  }, [user]);

  //radom color generator
  const generateTagColor = () => {
    const hue = Math.floor(Math.random() * 360);
    return {
      bg: `hsl(${hue}, 70%, 92%)`,
      text: `hsl(${hue}, 60%, 35%)`,
      dot: `hsl(${hue}, 70%, 50%)`,
    };
  };

  // ✅ ADD TAG
  const handleAddTag = () => {
    const tag = inputTag.trim();
    if (!tag) return;
    if (tags.some((t) => tagName(t).toLowerCase() === tag.toLowerCase())) {
      alert(`Tag "${tag}" already exists.`);
      return;
    }

    // setTags([...tags, { tag, color: generateTagColor() }]);
    setTags([
      ...tags,
      {
        name: tag, // ✅ FIX
        color: generateTagColor(),
      },
    ]);
    setInputTag("");
  };

  // ✅ REMOVE TAG
  const handleRemoveTag = (tag) => {
    setTags(tags.filter((t) => tagName(t) !== tag));
  };

  // 🔥 SAVE TAGS TO FIRESTORE
  const handleSave = async () => {
    if (!user || !loaded) return;

    try {
      setLoading(true);

      const keep = new Set(tags.map(tagName));

      // 1) Read-only: find notes that still carry a tag which is being removed.
      const notesRef = collection(db, "users", user.uid, "notes");
      const snap = await getDocs(notesRef);
      const affected = snap.docs.filter((d) =>
        (d.data().tags || []).some((t) => !keep.has(tagName(t))),
      );

      // 2) Ask before touching any note. Notes are never deleted, only the tag is removed.
      if (affected.length > 0) {
        const ok = window.confirm(
          `${affected.length} note${affected.length !== 1 ? "s" : ""} will have a removed tag taken off.\n` +
            "The notes themselves will NOT be deleted.\n\nContinue?",
        );
        if (!ok) return;
      }

      // 3) Save tag list (single source of truth for tag colours).
      const ref = doc(db, "users", user.uid, "settings", "main");
      await setDoc(ref, { tags, updatedAt: new Date() }, { merge: true });

      // 4) Only strip removed tag names from the affected notes.
      await Promise.all(
        affected.map((d) =>
          updateDoc(d.ref, {
            tags: (d.data().tags || []).filter((t) => keep.has(tagName(t))),
          }),
        ),
      );

      onClose();
    } catch (err) {
      console.error("Save Error:", err);
      alert("Error saving tags!");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center z-50">
      <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 shadow-pop p-6 mx-4">
        {/* HEADER */}
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-lg font-bold tracking-tight text-slate-900">Manage Tags</h2>
          <button
            onClick={onClose}
            className="text-slate-500 hover:text-slate-800 text-xl rounded-lg w-8 h-8 hover:bg-slate-100"
          >
            ✕
          </button>
        </div>

        {/* TAG LIST */}
        <div className="mb-5">
          <label className="text-sm font-semibold text-slate-700 mb-2 block">
            Tags
          </label>

          <div className="flex flex-wrap gap-2 mb-3">
            {tags.map((tagObj, i) => {
              const color = tagObj?.color || {
                bg: "#f3f4f6",
                text: "#374151",
                dot: "#9ca3af",
              };

              return (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full text-sm flex items-center gap-2"
                  style={{
                    backgroundColor: color.bg,
                    color: color.text,
                  }}
                >
                  {/* Dot */}
                  <span
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: color.dot }}
                  />
                  {tagObj.name || tagObj} {/* ✅ fallback for old data */}
                  <button
                    onClick={() => handleRemoveTag(tagName(tagObj))}
                    aria-label={`Remove tag ${tagName(tagObj)}`}
                  >
                    ✕
                  </button>
                </span>
              );
            })}
          </div>

          {/* INPUT */}
          <div className="flex gap-2">
            <input
              value={inputTag}
              onChange={(e) => setInputTag(e.target.value)}
              placeholder="Enter tag..."
              className="flex-1 h-11 border border-slate-300 px-3.5 rounded-xl text-slate-900 placeholder:text-slate-400 outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-500/15"
            />
            <button
              onClick={handleAddTag}
              className="bg-brand-600 hover:bg-brand-700 text-white px-5 rounded-xl font-semibold"
            >
              Add
            </button>
          </div>
        </div>

        {/* ACTION BUTTONS */}
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="h-11 px-5 rounded-xl border border-slate-200 text-slate-700 font-semibold hover:bg-slate-50"
          >
            Cancel
          </button>

          <button
            onClick={handleSave}
            disabled={loading || !loaded}
            className="h-11 px-5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold shadow-sm shadow-brand-600/30 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? "Saving..." : "Save Tags"}
          </button>
        </div>
      </div>
    </div>
  );
}
