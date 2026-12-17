// DEV-ONLY in-memory stand-in for firebase/firestore, used by vite.mock.config.js.
// It lets the REAL Dashboard run with fake data and no network, so UI work can be
// reviewed without touching any Firebase project (real or test).
const store = new Map(); // "users/uid/notes/ID" -> data
const listeners = new Set();
let counter = 100;

class Timestamp {
  constructor(d) { this.d = d; }
  toDate() { return this.d; }
}
const ts = (d) => new Timestamp(d);
const now = new Date();
const daysAgo = (n) => new Date(now.getTime() - n * 86400000);
const UID = "test-user";

const note = (id, o) => store.set(`users/${UID}/notes/${id}`, { title: "", text: "", tags: [], color: "#F0F9FF", favorite: false, archived: false, createdAt: ts(daysAgo(1)), ...o });
const hue = (h) => ({ bg: `hsl(${h}, 70%, 92%)`, text: `hsl(${h}, 60%, 35%)`, dot: `hsl(${h}, 70%, 50%)` });
store.set(`users/${UID}/settings/main`, { tags: [
  { name: "work", color: hue(220) }, { name: "design", color: hue(280) }, { name: "personal", color: hue(140) },
  { name: "dev", color: hue(20) }, { name: "ideas", color: hue(55) },
] });
note("1", { title: "Sprint planning", text: "Review the backlog, agree on scope and assign owners for every ticket before Friday.", tags: ["work", "dev"], favorite: true, color: "#F0F9FF", createdAt: ts(daysAgo(0)) });
note("2", { title: "A very long note title that should wrap onto two lines and then be clipped neatly", text: "# Heading\n**Bold** text with [a link](https://example.com) and `inline code` inside the preview of this card.", tags: ["design"], color: "#F0FDFA", createdAt: ts(daysAgo(1)) });
note("3", { title: "Architecture sketch", text: "┌──────────┐\n│  ┌──┐    │\n└──┴──┴────┘", tags: ["dev"], color: "#F0FDF4", createdAt: ts(daysAgo(2)) });
note("4", { title: "Pasted HTML", text: "<div><h2>Release notes</h2><p>Fixed login&nbsp;errors &amp; improved search.</p></div>", tags: ["work", "ideas", "personal"], color: "#FFFBEB", favorite: true, createdAt: ts(daysAgo(3)) });
note("5", { title: "Old note from last year", text: "Kept to check that the year shows when it is not the current one.", tags: ["personal", "unknown-tag"], color: "#FFF7ED", createdAt: ts(new Date(now.getFullYear() - 1, 5, 14)) });
note("6", { title: "", text: "", color: "#FFF1F2", createdAt: ts(daysAgo(5)) });
note("7", { title: "Grocery list", text: "- milk\n- eggs\n- bread\n- coffee beans\n- oranges\n- rice\n- olive oil\n- tomatoes\n- basil", tags: ["personal"], color: "#FDF4FF", createdAt: ts(daysAgo(6)) });
note("8", { title: "Weekend ideas", text: "Cycle along the river, try the new ramen place, finish the book and call home.", tags: ["ideas"], color: "#EEF2FF", favorite: true, createdAt: ts(daysAgo(7)) });
note("9", { title: "Design review notes", text: "Spacing is inconsistent on the settings page. Buttons need a clearer focus ring.", tags: ["design", "work"], color: "#F0F9FF", createdAt: ts(daysAgo(8)) });
note("10", { title: "Reading list", text: "Refactoring UI, The Design of Everyday Things, Don't Make Me Think.", tags: ["ideas"], color: "#F0FDFA", createdAt: ts(daysAgo(9)) });
note("11", { title: "Archived: Q1 retro", text: "What went well, what to improve, action items.", tags: ["work"], color: "#FFFBEB", archived: true, createdAt: ts(daysAgo(40)) });
note("12", { title: "Archived: Trip plan", text: "Flights, hotel and a rough itinerary.", tags: ["personal"], color: "#F0FDF4", archived: true, createdAt: ts(daysAgo(60)) });

const seg = (args) => args.filter((a) => typeof a === "string");
export const getFirestore = () => ({});
export const collection = (_db, ...p) => ({ kind: "col", path: seg(p).join("/") });
export const doc = (base, ...p) => {
  const path = (base?.kind === "col" ? [base.path, ...seg(p)] : seg(p)).join("/");
  return { kind: "doc", path, id: path.split("/").pop() };
};
export const query = (c) => c;
export const serverTimestamp = () => ts(new Date());

const colDocs = (path) =>
  [...store.entries()]
    .filter(([k]) => k.startsWith(path + "/") && !k.slice(path.length + 1).includes("/"))
    .map(([k, v]) => ({ id: k.split("/").pop(), data: () => v, ref: { kind: "doc", path: k, id: k.split("/").pop() } }));
const snapFor = (ref) => (ref.kind === "col" ? { docs: colDocs(ref.path) } : { data: () => store.get(ref.path), exists: () => store.has(ref.path) });
const notify = () => listeners.forEach((l) => l());

export const onSnapshot = (ref, cb, onError) => {
  // ?fail=1 makes the FIRST notes load fail, so the error state and Retry can be reviewed.
  // (React StrictMode runs the effect twice in dev, so the first two attempts fail; Retry is the 3rd.)
  window.__noteLoads = (window.__noteLoads || 0) + (ref.path.endsWith("/notes") ? 1 : 0);
  if (ref.path.endsWith("/notes") && new URLSearchParams(location.search).get("fail") === "1" && window.__noteLoads <= 2) {
    setTimeout(() => onError?.(new Error("mock offline")), 400);
    return () => {};
  }
  const fire = () => cb(snapFor(ref));
  listeners.add(fire);
  setTimeout(fire, 400); // small delay so the skeleton state is visible
  return () => listeners.delete(fire);
};
export const getDocs = async (ref) => snapFor(ref);
export const addDoc = async (col, data) => { const id = "m" + counter++; store.set(`${col.path}/${id}`, data); notify(); return { id }; };
export const setDoc = async (ref, data, opts) => { store.set(ref.path, opts?.merge ? { ...(store.get(ref.path) || {}), ...data } : data); notify(); };
export const updateDoc = async (ref, patch) => { store.set(ref.path, { ...(store.get(ref.path) || {}), ...patch }); notify(); };
export const deleteDoc = async (ref) => { store.delete(ref.path); notify(); };
