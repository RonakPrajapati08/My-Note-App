/* eslint-disable react-refresh/only-export-components -- dev-only entry file, never hot-reloaded as a module */
// DEV-ONLY visual reference for the design system. Not part of the app or its routes
// (the production build only bundles index.html). Open: /My-Note-App/design-preview.html
//   ?theme=dark   dark mode        ?open=modal|menu   open a dialog / menu
//   ?selftest=1   run keyboard + utility self-tests
import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import toast from "react-hot-toast";
import "./index.css";
import AppToaster from "./Components/UI/AppToaster";
import Button from "./Components/UI/Button";
import IconButton from "./Components/UI/IconButton";
import Input from "./Components/UI/Input";
import Select from "./Components/UI/Select";
import Menu, { MenuItem, MenuSeparator } from "./Components/UI/Menu";
import Modal, { ModalBody, ModalFooter, ModalHeader } from "./Components/UI/Modal";
import TagChip from "./Components/UI/TagChip";
import NoteCard from "./Components/NoteCard/NoteCard";
import { buildTagMap } from "./utils/tags";
import { formatNoteDate, plainPreview } from "./utils/text";

const q = new URLSearchParams(location.search);
const dark = q.get("theme") === "dark";
document.documentElement.classList.toggle("dark", dark);

const tagMap = buildTagMap([
  { name: "work", color: { bg: "hsl(220, 70%, 92%)", text: "hsl(220, 60%, 35%)", dot: "hsl(220, 70%, 50%)" } },
  { name: "design", color: { bg: "hsl(280, 70%, 92%)", text: "hsl(280, 60%, 35%)", dot: "hsl(280, 70%, 50%)" } },
  { name: "personal", color: { bg: "hsl(140, 70%, 92%)", text: "hsl(140, 60%, 35%)", dot: "hsl(140, 70%, 50%)" } },
  { name: "dev", color: { bg: "hsl(20, 70%, 92%)", text: "hsl(20, 60%, 35%)", dot: "hsl(20, 70%, 50%)" } },
  { name: "ideas", color: { bg: "hsl(55, 70%, 92%)", text: "hsl(55, 60%, 35%)", dot: "hsl(55, 70%, 50%)" } },
]);

const COLORS = ["#F0F9FF", "#F0FDFA", "#F0FDF4", "#FFFBEB", "#FFF7ED", "#FFF1F2", "#FDF4FF", "#EEF2FF"];
const NOW = new Date();
const note = (i, o) => ({ id: "n" + i, color: COLORS[i % 8], createdAt: NOW, tags: [], ...o });

const NOTES = [
  note(0, { title: "Sprint planning", text: "Review the backlog, agree on scope and assign owners for every ticket before Friday.", tags: ["work", "dev"], favorite: true }),
  note(1, { title: "A very long note title that should wrap onto two lines and then be clipped neatly", text: "# Heading\n**Bold** text with [a link](https://example.com) and `inline code` inside the preview.", tags: ["design"] }),
  note(2, { title: "Architecture sketch", text: "┌──────────┐\n│  Client  │\n└────┬─────┘\n     │\n┌────▼─────┐\n└──────────┘", tags: ["dev"] }),
  note(3, { title: "Pasted HTML", text: "<div class=\"x\"><h2>Release notes</h2><p>Fixed login&nbsp;errors &amp; improved search.</p></div>", tags: ["work", "ideas", "personal"] }),
  note(4, { title: "Old note from last year", text: "Kept to check that the year shows when it is not the current one.", createdAt: new Date(NOW.getFullYear() - 1, 5, 14), tags: ["personal", "unknown-tag"] }),
  note(5, { title: "", text: "", tags: [] }),
  note(6, { title: "Grocery list", text: "- milk\n- eggs\n- bread\n- coffee beans\n- oranges\n- rice\n- olive oil\n- tomatoes\n- basil", tags: ["personal"], archived: true }),
  note(7, { title: "Weekend ideas", text: "Cycle along the river, try the new ramen place, finish the book and call home.", tags: ["ideas"] }),
];

const Section = ({ title, children }) => (
  <section className="mb-10">
    <h2 className="text-xl font-bold mb-4">{title}</h2>
    {children}
  </section>
);

function Swatch({ name, className }) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <span className={`w-9 h-9 rounded-control border border-border ${className}`} />
      <span className="text-muted">{name}</span>
    </div>
  );
}

function ModalDemo({ onClose }) {
  return (
    <Modal onClose={onClose} labelledBy="demo-title" describedBy="demo-desc" size="sm">
      <ModalHeader>
        <h3 id="demo-title" className="text-xl font-bold">Delete this note?</h3>
        <p id="demo-desc" className="text-sm text-muted mt-1.5">This note will be permanently removed. This cannot be undone.</p>
      </ModalHeader>
      <ModalBody>
        <Input label="Type DELETE to confirm" placeholder="DELETE" />
      </ModalBody>
      <ModalFooter>
        <Button variant="secondary" onClick={onClose}>Cancel</Button>
        <Button variant="danger">Delete note</Button>
      </ModalFooter>
    </Modal>
  );
}

function SelfTest() {
  const [out, setOut] = useState("running…");
  useEffect(() => {
    if (window.__selftestStarted) return; // StrictMode runs effects twice; run the tests once
    window.__selftestStarted = true;
    const tick = (ms = 80) => new Promise((r) => setTimeout(r, ms));
    const key = (el, k, shift = false) =>
      el.dispatchEvent(new KeyboardEvent("keydown", { key: k, shiftKey: shift, bubbles: true, cancelable: true }));
    const results = [];
    const ae = () => { const a = document.activeElement; return a ? `${a.tagName}#${a.id}[${a.getAttribute("aria-label") || a.textContent.slice(0, 20)}]` : "none"; };
    const t = (name, ok, extra = "") => results.push(`${ok ? "PASS" : "FAIL"}  ${name}${extra ? " – " + extra : ""}`);

    (async () => {
      // utilities
      t("preview: strips HTML", plainPreview("<p>Hello&nbsp;<b>world</b></p>") === "Hello world", plainPreview("<p>Hello&nbsp;<b>world</b></p>"));
      t("preview: strips markdown", plainPreview("# Title\n**bold** [link](http://x.y)") === "Title bold link", plainPreview("# Title\n**bold** [link](http://x.y)"));
      t("preview: box drawing -> placeholder", plainPreview("┌────┐\n│    │\n└────┘") === "Code or diagram");
      t("preview: empty stays empty", plainPreview("   ") === "");
      t("date: current year has no year", !/\d{4}/.test(formatNoteDate(new Date())));
      t("date: other year shows year", /2020/.test(formatNoteDate(new Date(2020, 0, 5))));

      // modal focus trap / Esc / focus return
      const opener = document.getElementById("open-modal");
      opener.focus();
      opener.click();
      await tick();
      const panel = document.querySelector('[role="dialog"]');
      t("modal: opens", !!panel);
      if (panel) {
        t("modal: focus moves inside", panel.contains(document.activeElement));
        const f = [...panel.querySelectorAll("button,input")];
        f[f.length - 1].focus();
        key(document.activeElement, "Tab");
        t("modal: Tab on last wraps to first", document.activeElement === f[0]);
        key(document.activeElement, "Tab", true);
        t("modal: Shift+Tab on first wraps to last", document.activeElement === f[f.length - 1]);
        t("modal: page scroll locked", document.body.style.overflow === "hidden");
        key(document.activeElement, "Escape");
        await tick();
        t("modal: Esc closes", !document.querySelector('[role="dialog"]'));
        t("modal: focus returns to opener", document.activeElement === opener, "active=" + ae());
        t("modal: scroll restored", document.body.style.overflow !== "hidden");
      }

      // menu keyboard
      const trig = document.getElementById("menu-trigger-wrap").querySelector("button");
      trig.focus();
      key(trig, "ArrowDown");
      await tick();
      const items = [...document.querySelectorAll('[role="menuitem"]')];
      t("menu: ArrowDown opens + focuses first item", items.length > 0 && document.activeElement === items[0], `items=${items.length} active=${ae()}`);
      key(document.activeElement, "ArrowDown");
      t("menu: ArrowDown moves", document.activeElement === items[1]);
      key(document.activeElement, "End");
      t("menu: End -> last", document.activeElement === items[items.length - 1]);
      key(document.activeElement, "Escape");
      await tick();
      t("menu: Esc closes and refocuses trigger", !document.querySelector('[role="menu"]') && document.activeElement === trig);

      setOut(results.join("\n"));
    })().catch((e) => setOut(results.join("\n") + "\nERROR " + e.message));
  }, []);
  return <pre id="selftest" className="text-xs whitespace-pre-wrap p-3 rounded-card border border-border bg-surface">{out}</pre>;
}

function Preview() {
  const [modal, setModal] = useState(q.get("open") === "modal");
  const [view, setView] = useState("grid");
  return (
    <div className="min-h-screen bg-bg text-ink p-4 sm:p-8">
      <div className="max-w-[1100px] mx-auto">
        <header className="flex items-center justify-between gap-3 mb-8">
          <div>
            <h1 className="text-display font-bold">Noteflow design system</h1>
            <p className="text-sm text-muted">Step 1 · tokens and base components · {dark ? "dark" : "light"}</p>
          </div>
          <a className="text-sm font-semibold text-primary-ink underline" href={dark ? "?" : "?theme=dark"}>Switch to {dark ? "light" : "dark"}</a>
        </header>

        {q.get("selftest") && <Section title="Self-test"><SelfTest /></Section>}

        <Section title="Colour tokens">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-5">
            <Swatch name="bg" className="bg-bg" /><Swatch name="surface" className="bg-surface" />
            <Swatch name="border" className="bg-border" /><Swatch name="text" className="bg-ink" />
            <Swatch name="muted" className="bg-muted" /><Swatch name="primary (button)" className="bg-primary" />
            <Swatch name="primary ink" className="bg-primary-ink" /><Swatch name="danger" className="bg-danger" />
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {["blue", "teal", "green", "yellow", "orange", "red", "pink", "purple"].map((n) => (
              <Swatch key={n} name={`note-${n}`} className={`bg-note-${n}`} />
            ))}
          </div>
        </Section>

        <Section title="Type scale (12 · 14 · 16 · 20 · 28)">
          <p className="text-display font-bold">28 / 700 Display heading</p>
          <p className="text-xl font-semibold">20 / 600 Section title</p>
          <p className="text-base font-medium">16 / 500 Card title and large body</p>
          <p className="text-sm">14 / 400 Body text and controls</p>
          <p className="text-xs text-muted">12 / 400 Captions, dates and chips</p>
        </Section>

        <Section title="Buttons">
          <div className="flex flex-wrap gap-3 mb-3">
            <Button icon="plus">New note</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger" icon="trash">Delete</Button>
            <Button loading>Saving</Button>
            <Button disabled>Disabled</Button>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">Small 32</Button><Button size="md">Medium 40</Button><Button size="lg">Large 44</Button>
            <IconButton icon="search" label="Search" /><IconButton icon="star" label="Favorite" filled pressed />
            <IconButton icon="trash" label="Delete" variant="danger" /><IconButton icon="sun" label="Theme" variant="secondary" />
            <IconButton icon="plus" label="New note" variant="primary" />
          </div>
        </Section>

        <Section title="Inputs, select, menu">
          <div className="grid sm:grid-cols-2 gap-4 max-w-[760px] mb-5">
            <Input label="Search" icon="search" placeholder="Search notes…" />
            <Input label="Email" type="email" defaultValue="you@example.com" hint="We never share your email." />
            <Input label="Password" type="password" revealable defaultValue="secret123" />
            <Input label="Title" error="Please add a title or some content." defaultValue="" />
            <Select label="Sort by" defaultValue="new"><option value="new">Newest first</option><option>Oldest first</option><option>Title A–Z</option></Select>
            <div className="flex items-end" id="menu-trigger-wrap">
              <Menu defaultOpen={q.get("open") === "menu"} trigger={(p) => <IconButton icon="more" label="More actions" variant="secondary" {...p} />}>
                <MenuItem icon="tag">Manage tags</MenuItem>
                <MenuItem icon="moon">Dark theme</MenuItem>
                <MenuSeparator />
                <MenuItem icon="trash" danger>Delete all notes…</MenuItem>
              </Menu>
            </div>
          </div>
        </Section>

        <Section title="Tag chips">
          <div className="flex flex-wrap gap-2">
            {["work", "design", "personal", "dev", "ideas", "not-in-settings"].map((n) => <TagChip key={n} name={n} tagMap={tagMap} />)}
            <TagChip name="removable" tagMap={tagMap} onRemove={() => {}} />
            <TagChip name="medium" tagMap={tagMap} size="md" />
          </div>
        </Section>

        <Section title="Dialog and toast">
          <div className="flex flex-wrap gap-3">
            <Button id="open-modal" variant="secondary" onClick={() => setModal(true)}>Open dialog</Button>
            <Button variant="secondary" onClick={() => toast.success("Note saved")}>Success toast</Button>
            <Button variant="secondary" onClick={() => toast.error("Could not save note. Try again.")}>Error toast</Button>
          </div>
        </Section>

        <Section title="Note cards (8 tints)">
          <div className="flex gap-2 mb-4">
            <Button size="sm" variant={view === "grid" ? "primary" : "secondary"} onClick={() => setView("grid")}>Grid</Button>
            <Button size="sm" variant={view === "list" ? "primary" : "secondary"} onClick={() => setView("list")}>List</Button>
          </div>
          <div className={view === "grid" ? "grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(260px,1fr))]" : "grid gap-3"}>
            {NOTES.map((n) => (
              <NoteCard key={n.id} note={n} tagMap={tagMap} listView={view === "list"}
                onEdit={() => {}} onDelete={() => {}} onFavorite={() => {}} onArchive={() => {}} />
            ))}
          </div>
        </Section>
      </div>
      {modal && <ModalDemo onClose={() => setModal(false)} />}
      <AppToaster />
    </div>
  );
}

createRoot(document.getElementById("root")).render(<StrictMode><Preview /></StrictMode>);
