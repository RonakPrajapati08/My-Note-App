// READ-ONLY backup of your notes and settings to a local JSON file.
// It signs in, then only calls getDocs(). It never writes to Firestore.
//
// Usage:  npm run backup
// Output: backups/noteflow-backup-<timestamp>.json   (folder is git-ignored)

import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import readline from "node:readline";
import { initializeApp } from "firebase/app";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { getFirestore, collection, getDocs } from "firebase/firestore";

// Reuse the public web config from src/firebase.js (no secrets duplicated here).
const src = readFileSync(new URL("../src/firebase.js", import.meta.url), "utf8");
const pick = (k) => src.match(new RegExp(`${k}:\\s*"([^"]+)"`))?.[1];
const firebaseConfig = {
  apiKey: pick("apiKey"),
  authDomain: pick("authDomain"),
  projectId: pick("projectId"),
  appId: pick("appId"),
};

function ask(question, hidden = false) {
  return new Promise((resolve) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    if (hidden) {
      rl._writeToOutput = (s) => { if (s.includes(question)) rl.output.write(s); };
    }
    rl.question(question, (a) => { rl.close(); if (hidden) console.log(); resolve(a.trim()); });
  });
}

// Firestore Timestamps -> ISO strings so the JSON is human-readable.
const replacer = (_k, v) =>
  v && typeof v === "object" && typeof v.toDate === "function" ? { __timestamp: v.toDate().toISOString() } : v;

const email = process.env.BACKUP_EMAIL || (await ask("Email: "));
const password = process.env.BACKUP_PASSWORD || (await ask("Password: ", true));

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

const { user } = await signInWithEmailAndPassword(auth, email, password);
console.log(`Signed in as ${user.email} (uid ${user.uid}). Reading only...`);

const dump = async (name) =>
  (await getDocs(collection(db, "users", user.uid, name))).docs.map((d) => ({ id: d.id, data: d.data() }));

const notes = await dump("notes");
const settings = await dump("settings");

const out = {
  exportedAt: new Date().toISOString(),
  uid: user.uid,
  email: user.email,
  counts: { notes: notes.length, archived: notes.filter((n) => n.data.archived).length, settings: settings.length },
  notes,
  settings,
};

mkdirSync(new URL("../backups/", import.meta.url), { recursive: true });
const file = new URL(`../backups/noteflow-backup-${Date.now()}.json`, import.meta.url);
writeFileSync(file, JSON.stringify(out, replacer, 2));

console.log(`Done. ${notes.length} notes (${out.counts.archived} archived), ${settings.length} settings doc(s).`);
console.log(`Saved to: ${file.pathname.replace(/^\/([A-Za-z]:)/, "$1")}`);
process.exit(0);
