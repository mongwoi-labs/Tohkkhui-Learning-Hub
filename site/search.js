// One index for the command palette, domain pages and library.
window.AtlasSearch = (data) => {
  const { tracks, resources, lessons } = data,
    byId = new Map(tracks.map((t) => [t.id, t]));
  const lower = (s) =>
    s
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[\u0300-\u036f]/g, "");
  const names = (r) => r.tracks.map((k) => byId.get(k).name).join(" ");
  const index = (r, extra = "") => ({
    r,
    title: lower(r.title),
    body: lower([extra, r.description, r.url, r.tech, r.collection].join(" ")),
  });
  const docs = resources.map((r) =>
    index(
      r,
      [names(r), ...r.placements.flatMap((p) => [p.topic, p.category])].join(
        " ",
      ),
    ),
  );
  const pages = [];
  function put(title, kind, url, description = "", domain = "") {
    pages.push(index({ title, kind, url, description, domain }, kind));
  }
  for (const [name, route] of [
    ["Resource library", "./#library"],
    ["Study Studio", "./#study-studio"],
    ["My Learning", "./#dashboard"],
    ["Learning pathways", "./#paths"],
    ["Knowledge Atlas", "./#atlas"],
    ["About TOHKHHUI", "about.html"],
    ["PraxisForge", "https://mongwoi-labs.github.io/PraxisForge/"],
    ["Privacy & accessibility", "trust.html"],
  ])
    put(name, "Destination", route);
  for (const t of tracks) {
    const path = t.id + ".html";
    put(t.name, "Domain", path, t.description, t.id);
    put(
      t.name + " pathway",
      "Pathway",
      path + "#roadmap",
      t.steps.join(" "),
      t.id,
    );
    put(t.project, "Project", path + "#project", t.name, t.id);
    for (const topic of t.topics)
      put(
        topic,
        t.name + " · Topic",
        path + "?topic=" + encodeURIComponent(topic) + "#library",
        "",
        t.id,
      );
  }
  lessons.forEach(([topic, title], i) =>
    put(
      topic + " · " + title,
      "Workshop",
      "creative-engineering.html#lesson-" + (i + 1),
      "",
      "creative-engineering",
    ),
  );
  // Single insertion, deletion, substitution or adjacent transposition.
  function close(a, b) {
    if (Math.abs(a.length - b.length) > 1) return false;
    let i = 0;
    while (i < a.length && a[i] === b[i]) i++;
    if (a.length !== b.length)
      return a.length > b.length
        ? a.slice(i + 1) === b.slice(i)
        : a.slice(i) === b.slice(i + 1);
    return (
      a.slice(i + 1) === b.slice(i + 1) ||
      (a[i] === b[i + 1] &&
        a[i + 1] === b[i] &&
        a.slice(i + 2) === b.slice(i + 2))
    );
  }
  function rank(rows, text) {
    const q = lower(text.trim()),
      terms = q.split(/\s+/);
    if (!q) return rows.map((x) => ({ r: x.r, score: 0 }));
    const found = [];
    for (const { title, body, r } of rows) {
      let score =
        title === q
          ? 150
          : title.startsWith(q)
            ? 85
            : title.includes(q)
              ? 55
              : 0;
      for (const term of terms) {
        if (title.includes(term)) score += 20;
        else if (body.includes(term)) score += 4;
        else if (
          term.length >= 4 &&
          title.split(/[^a-z0-9]+/).some((word) => close(word, term))
        )
          score += 9;
        else {
          score = -1;
          break;
        }
      }
      if (score >= 0) found.push({ r, score });
    }
    return found.sort((a, b) => b.score - a.score);
  }
  function highlight(el, title, q) {
    el.textContent = "";
    const words = q
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
    if (!words.length) {
      el.textContent = title;
      return el;
    }
    title
      .split(new RegExp("(" + words.join("|") + ")", "ig"))
      .forEach((s, i) => {
        if (i % 2) {
          const m = document.createElement("mark");
          m.textContent = s;
          el.append(m);
        } else el.append(s);
      });
    return el;
  }
  return { docs, pages, rank, highlight, byId };
};
