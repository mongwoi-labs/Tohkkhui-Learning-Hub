"use strict";
(() => {
  const $ = (id) => document.getElementById(id),
    note = $("notebook"),
    key = "tohkkhui-notes-v1",
    journal = "tohkkhui-study-v1";
  const status = (text) => ($("noteStatus").textContent = text);
  try {
    note.value = localStorage.getItem(key) || "";
  } catch {
    status("Storage unavailable.");
  }
  note.oninput = () => {
    try {
      localStorage.setItem(key, note.value);
      status("Notes saved on this device.");
    } catch {
      status("Storage unavailable. Export notes now.");
    }
  };
  function current() {
    try {
      return JSON.parse(localStorage.getItem(journal)) || { logs: [] };
    } catch {
      return { logs: [] };
    }
  }
  function history() {
    const box = $("sessions");
    box.replaceChildren();
    const logs = current().logs;
    if (!Array.isArray(logs) || !logs.length) {
      box.textContent =
        "Log a session to record your study time and reflections.";
      return;
    }
    const list = [...logs].reverse();
    function more() {
      for (const x of list.splice(0, 20)) {
        if (!x) continue;
        const item = document.createElement("details"),
          label = document.createElement("summary"),
          text = document.createElement("p");
        label.textContent =
          x.date + " · " + x.minutes + " min · " + (x.goal || "Study session");
        text.textContent = x.recall || "No recall entry";
        item.append(label, text);
        box.append(item);
      }
      if (list.length) {
        const b = document.createElement("button");
        b.textContent = "Older sessions";
        b.onclick = () => {
          b.remove();
          more();
        };
        box.append(b);
      }
    }
    more();
  }
  document.addEventListener("tohkkhui:study-updated", history);
  history();
  $("journalExport").onclick = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob(
        [JSON.stringify({ version: 1, ...current(), notes: note.value })],
        { type: "application/json" },
      ),
    );
    a.download = "tohkkhui-notes.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  };
  $("journalImport").onclick = () => $("journalFile").click();
  $("journalFile").onchange = async (e) => {
    try {
      const f = e.target.files[0];
      if (!f || f.size > 12000000) throw Error();
      const data = JSON.parse(await f.text()),
        s = current();
      function str(v, n) {
        if (v === undefined) return "";
        if (typeof v !== "string" || v.length > n) throw Error();
        return v;
      }
      function log(l) {
        if (
          !Number.isInteger(l.minutes) ||
          l.minutes < 1 ||
          l.minutes > 600 ||
          typeof l.date !== "string" ||
          !/^\d{4}-\d\d-\d\d$/.test(l.date) ||
          new Date(l.date).toISOString().slice(0, 10) !== l.date
        )
          throw Error();
        return {
          date: l.date,
          minutes: l.minutes,
          goal: str(l.goal, 200),
          recall: str(l.recall, 1000),
        };
      }
      if (
        data.version !== 1 ||
        !Array.isArray(data.logs) ||
        data.logs.length > 2000
      )
        throw Error();
      const existing = s.logs.map(log),
        seen = new Map();
      for (const x of existing) {
        const k = JSON.stringify(x);
        seen.set(k, (seen.get(k) || 0) + 1);
      }
      for (const x of data.logs.map(log)) {
        const k = JSON.stringify(x);
        if (seen.get(k)) seen.set(k, seen.get(k) - 1);
        else existing.push(x);
      }
      if (existing.length > 2000) throw Error();
      const merged = {
        logs: existing.sort((a, b) => a.date.localeCompare(b.date)),
      };
      for (const k of ["goal", "cue", "action", "recall"]) {
        const v = str(data[k], k === "recall" ? 1000 : 200);
        merged[k] = s[k] || v;
      }
      const notes = str(data.notes, 40000);
      const value =
        notes && !note.value.includes(notes)
          ? [note.value, notes].filter(Boolean).join("\n\n")
          : note.value;
      if (value.length > 40000) throw Error();
      const old = localStorage.getItem(journal);
      localStorage.setItem(journal, JSON.stringify(merged));
      try {
        localStorage.setItem(key, value);
      } catch (err) {
        if (old === null) localStorage.removeItem(journal);
        else localStorage.setItem(journal, old);
        throw err;
      }
      location.reload();
    } catch {
      status(
        "Import failed. Check journal format, size and available storage.",
      );
    } finally {
      e.target.value = "";
    }
  };
  const btn = $("focusMode");
  btn.onclick = () => {
    const on = document.body.classList.toggle("focused");
    btn.setAttribute("aria-pressed", String(on));
    btn.textContent = on ? "Exit focus mode" : "Focus mode";
    btn.focus();
    btn.scrollIntoView({ block: "center" });
  };
  document.addEventListener("keydown", (e) => {
    if ($("study-studio").hidden || document.querySelector("dialog[open]"))
      return;
    if (e.key === "Escape" && document.body.classList.contains("focused"))
      btn.click();
    if (e.altKey && ["t", "f"].includes(e.key.toLowerCase())) {
      e.preventDefault();
      if (e.key.toLowerCase() === "f") btn.click();
      else $($("focusStart").disabled ? "focusPause" : "focusStart").click();
    }
  });
})();
