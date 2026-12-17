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

export default function TagForm({ user, onClose }) {
  const [tags, setTags] = useState([]);
  const [inputTag, setInputTag] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔥 Load existing tags
  useEffect(() => {
    if (!user) return;

    const ref = doc(db, "users", user.uid, "settings", "main");

    const unsub = onSnapshot(ref, (snap) => {
      const data = snap.data();
      if (data) {
        setTags(data.tags || []);
      }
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
    if (!tag || tags.includes(tag)) return;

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
    setTags(tags.filter((t) => t.name !== tag));
  };

  // 🔥 SAVE TAGS TO FIRESTORE
  const handleSave = async () => {
    if (!user) return;

    try {
      setLoading(true);

      const ref = doc(db, "users", user.uid, "settings", "main");

      // ✅ save tags
      await setDoc(
        ref,
        {
          tags,
          updatedAt: new Date(),
        },
        { merge: true },
      );

      // 🔥 SYNC NOTES (MAIN LOGIC)
      const notesRef = collection(db, "users", user.uid, "notes");
      const snap = await getDocs(notesRef);

      const updates = snap.docs.map(async (docSnap) => {
        const note = docSnap.data();

        if (!note.tags || note.tags.length === 0) return;

        // 👉 keep only valid tags
        // const cleanedTags = note.tags.filter((t) => tags.includes(t));
        const tagNames = tags.map((t) => t.name);

        const cleanedTags = note.tags.filter((t) => tagNames.includes(t));

        if (cleanedTags.length !== note.tags.length) {
          return updateDoc(docSnap.ref, {
            tags: cleanedTags,
          });
        }
      });

      await Promise.all(updates);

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
                    onClick={() => handleRemoveTag(tagObj.name || tagObj)}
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
            disabled={loading}
            className="h-11 px-5 rounded-xl bg-brand-600 hover:bg-brand-700 text-white font-semibold shadow-sm shadow-brand-600/30"
          >
            {loading ? "Saving..." : "Save Tags"}
          </button>
        </div>
      </div>
    </div>
  );
}
