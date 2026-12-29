"use strict";
(() => {
  const $ = (id) => document.getElementById(id),
    all = (q, p = document) => [...p.querySelectorAll(q)];
  function el(tag, text, cls) {
    const n = document.createElement(tag);
    if (text !== undefined) n.textContent = text;
    if (cls) n.className = cls;
    return n;
  }
  function button(text, fn, on) {
    const n = el("button", text);
    n.type = "button";
    n.onclick = fn;
    if (on != null) n.setAttribute("aria-pressed", String(on));
    return n;
  }
  function link(text, url, cls) {
    const n = el("a", text, cls);
    n.href = url;
    if (url.startsWith("https://")) {
      n.target = "_blank";
      n.rel = "noopener noreferrer";
    }
    return n;
  }
  const root = document.documentElement,
    D = window.ATLAS,
    { tracks, resources } = D,
    { docs, pages, rank, highlight, byId } = AtlasSearch(D);
  const home = !!$("home"),
    domain = document.body.dataset.domain,
    course = byId.get(domain),
    byKey = new Map(resources.map((r) => [r.id, r]));
  let msgTimer;
  function notify(msg) {
    $("message").textContent = msg;
    clearTimeout(msgTimer);
    msgTimer = setTimeout(() => ($("message").textContent = ""), 4300);
  }
  function get(key, def) {
    try {
      return localStorage.getItem("tohkkhui-" + key) ?? def;
    } catch {
      return def;
    }
  }
  function load(key, def) {
    try {
      return JSON.parse(get(key, "null")) ?? def;
    } catch {
      return def;
    }
  }
  function save(key, x) {
    try {
      localStorage.setItem(
        "tohkkhui-" + key,
        typeof x === "string" ? x : JSON.stringify(x),
      );
      return true;
    } catch {
      notify("Storage unavailable. Export your work before leaving.");
      return false;
    }
  }
  const mq = matchMedia("(prefers-reduced-motion: reduce)");
  function appearance() {
    const paused = mq.matches || get("motion") === "paused";
    root.dataset.motion = paused ? "paused" : "running";
    $("motion").disabled = mq.matches;
    $("motion").textContent = mq.matches
      ? "Device motion reduced"
      : paused
        ? "Resume motion"
        : "Pause motion";
    $("motion").setAttribute("aria-pressed", String(paused));
    $("theme").title = $("theme").ariaLabel =
      "Switch to " +
      (root.dataset.theme === "light" ? "dark" : "light") +
      " theme";
  }
  $("motion").onclick = () => {
    save("motion", root.dataset.motion === "paused" ? "running" : "paused");
    appearance();
  };
  $("theme").onclick = () => {
    const theme = (root.dataset.theme =
      root.dataset.theme === "light" ? "dark" : "light");
    save("theme", theme);
    appearance();
  };
  mq.addEventListener("change", appearance);
  appearance();
  function pin(value) {
    $("atlasPin").setAttribute("aria-pressed", String(value));
    $("atlasPin").textContent = value ? "Unpin index" : "Pin index on desktop";
    $("pinned")?.remove();
    if (value) {
      const n = $("menu").querySelector("nav").cloneNode(true);
      n.id = "pinned";
      n.setAttribute("aria-label", "Pinned index");
      document.querySelector("header").after(n);
    }
  }
  pin(get("index-lock") === "true");
  $("atlasPin").onclick = () => {
    const v = $("atlasPin").getAttribute("aria-pressed") !== "true";
    save("index-lock", String(v));
    pin(v);
  };
  $("explore").onclick = $("mobileMenu").onclick = () => $("menu").showModal();
  all("[data-close]").forEach(
    (b) => (b.onclick = () => b.closest("dialog").close()),
  );
  $("hubAccountSlot").addEventListener("click", () => $("menu").close(), true);
  const pal = $("palette"),
    input = $("heroSearch"),
    cmd = $("commands");
  function renderPalette() {
    const q = input.value.trim();
    const rows = q ? rank([...pages, ...docs], q) : pages.slice(0, 8);
    $("matches").textContent = q
      ? rows.length + " matches across the hub"
      : "Jump to a workspace";
    cmd.replaceChildren();
    for (const { r } of rows.slice(0, 14)) {
      const a = link("", r.url);
      if (r.id) a.dataset.visit = r.id;
      a.append(
        highlight(el("strong"), r.title, q),
        el("small", r.kind || r.placements[0].category + " ↗"),
      );
      cmd.append(a);
    }
    if (q)
      cmd.append(
        link(
          "Search the resource library →",
          "./?q=" + encodeURIComponent(q) + "#library",
        ),
      );
  }
  $("hubCommand").onclick = () => {
    input.value = "";
    renderPalette();
    pal.showModal();
    input.focus();
  };
  input.oninput = renderPalette;
  $("heroSearchForm").onsubmit = (e) => {
    e.preventDefault();
    cmd.querySelector("a")?.click();
  };
  pal.onkeydown = (e) => {
    if (!["ArrowDown", "ArrowUp"].includes(e.key)) return;
    e.preventDefault();
    const list = [input, ...all("a", cmd)];
    list[
      (list.indexOf(document.activeElement) +
        (e.key === "ArrowDown" ? 1 : -1) +
        list.length) %
        list.length
    ].focus();
  };
  document.addEventListener("keydown", (e) => {
    if (document.querySelector("dialog[open]")) return;
    if (
      ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") ||
      (e.key === "/" &&
        !e.target.matches("input,textarea,select,[contenteditable]"))
    ) {
      e.preventDefault();
      $("hubCommand").click();
    }
  });
  document.querySelector("kbd").dataset.shortcut = /Mac|iPhone|iPad/.test(
    navigator.platform,
  )
    ? "⌘ K"
    : "Ctrl K";
  const known = new Set([
    ...byKey.keys(),
    ...D.archived,
    ...Object.keys(D.aliases),
  ]);
  const clean = (a) =>
    Array.isArray(a) ? [...new Set(a.filter((i) => known.has(i)))] : [];
  let state, recent;
  function read() {
    const x = load("progress-v2", {});
    state = { saved: clean(x.saved), done: clean(x.done) };
    recent = clean(load("recent-v1", []))
      .filter((i) => byKey.has(i))
      .slice(0, 8);
  }
  read();
  const has = (k, id) =>
    state[k].includes(id) ||
    Object.keys(D.aliases).some(
      (old) => D.aliases[old] === id && state[k].includes(old),
    );
  function visit(id) {
    if (!byKey.has(id)) return;
    recent = [id, ...recent.filter((x) => x !== id)].slice(0, 8);
    save("recent-v1", recent);
    dashboard();
  }
  function resourceLink(r, title = r.title, cls) {
    const a = link(title, r.url, cls);
    a.dataset.visit = r.id;
    return a;
  }
  function dashboard() {
    if (course) {
      const rows = resources.filter((r) => r.tracks.includes(domain)),
        done = rows.filter((r) => has("done", r.id)).length;
      $("domainProgress").textContent =
        done + " of " + rows.length + " resources completed";
      $("domainBar").max = rows.length;
      $("domainBar").value = done;
    }
    if (!home) return;
    const saved = resources.filter((r) => has("saved", r.id)),
      done = resources.filter((r) => has("done", r.id)),
      last = byKey.get(recent[0]);
    const next =
      saved.find((r) => r !== last && !has("done", r.id)) ||
      (last &&
        resources.find(
          (r) =>
            r !== last &&
            !has("done", r.id) &&
            r.tracks.includes(last.tracks[0]) &&
            !recent.includes(r.id),
        ));
    for (const host of [$("resume"), $("nextUp")]) {
      host.replaceChildren();
      for (const [label, r, fallback, route] of [
        ["Last opened", last, "Explore the library", "#library"],
        ["Up next", next, "Choose a pathway", "#paths"],
        ["Bookmarks", saved.at(-1), "Find something to save", "#library"],
      ]) {
        const n = el("article", undefined, "panel");
        n.append(
          el("small", label),
          el("h3", r?.title || fallback),
          r ? resourceLink(r, "Open resource ↗") : link("Get started →", route),
        );
        host.append(n);
      }
    }
    $("progressLabel").textContent =
      done.length + " of " + resources.length + " resources completed";
    $("libraryProgress").max = resources.length;
    $("libraryProgress").value = done.length;
    $("showSaved").textContent = saved.length + " saved";
    $("showDone").textContent = done.length + " completed";
    $("recentList").replaceChildren(
      ...recent.map((id) => resourceLink(byKey.get(id))),
    );
    if (!recent.length)
      $("recentList").textContent = "Open a resource to start your history.";
    $("clearRecent").disabled = !recent.length;
    $("bookmarks").replaceChildren(...saved.map((r) => resourceLink(r)));
    if (!saved.length)
      $("bookmarks").append(link("Browse the library →", "#library"));
    $("goal").textContent =
      load("study-v1", {}).goal || "Choose your next study goal in the studio.";
    const tasks = load("review-v1", []);
    $("pending").textContent =
      (Array.isArray(tasks) ? tasks.filter((t) => t && !t.done).length : 0) +
      " open review tasks";
  }
  if (home) {
    $("account").onclick = () =>
      document.querySelector(".ecosystem-trigger").click();
    $("clearRecent").onclick = () => {
      recent = [];
      save("recent-v1", recent);
      dashboard();
    };
    $("backup").onclick = () => {
      const u = URL.createObjectURL(
        new Blob([JSON.stringify({ version: 2, ...state })], {
          type: "application/json",
        }),
      );
      const a = link("", u);
      a.download = "tohkkhui-progress.json";
      a.click();
      setTimeout(() => URL.revokeObjectURL(u), 1000);
    };
    $("importButton").onclick = () => $("restore").click();
    $("restore").onchange = async (e) => {
      try {
        const f = e.target.files[0];
        if (!f || f.size > 1000000) throw Error();
        const x = JSON.parse(await f.text());
        if (
          x.version !== 2 ||
          !["saved", "done"].every(
            (k) =>
              Array.isArray(x[k]) &&
              x[k].every((id) => typeof id === "string" && known.has(id)),
          )
        )
          throw Error();
        read();
        for (const k of ["saved", "done"])
          state[k] = clean([...state[k], ...x[k]]);
        if (save("progress-v2", state)) notify("Progress merged.");
        dashboard();
      } catch {
        notify("Invalid progress backup. No changes made.");
      } finally {
        e.target.value = "";
      }
    };
  }
  const fields = [
    "search",
    "track",
    "topic",
    "category",
    "personal",
    "collection",
    "level",
    "license",
    "cost",
    "resourceSort",
  ];
  let page = 0,
    compact = get("view") === "compact",
    current = "home";
  const val = (id) => $(id).value;
  function add(id, title, key = title) {
    $(id).add(new Option(title, key));
  }
  function topics() {
    const selected = byId.get(val("track"));
    $("topic").length = 1;
    for (const s of selected?.topics || []) add("topic", s);
    $("topic").disabled = !selected;
  }
  function initFilters() {
    for (const t of tracks) add("track", t.name, t.id);
    if (course) $("track").closest("label").hidden = true;
    for (const s of D.categories) add("category", s);
    for (const [s, k] of [
      ["All courses and lessons", "courses"],
      ["All books and chapters", "books"],
      ["YouTube", "youtube"],
      ["GitHub repositories", "github"],
    ])
      add("category", s, k);
    add("personal", "Saved", "saved");
    add("personal", "Completed", "done");
    for (const k of ["collection", "license", "level", "cost"])
      for (const s of [
        ...new Set(
          resources
            .map((r) => r[k])
            .filter(
              (v) =>
                v &&
                v !== "Provider terms" &&
                v !== "See license files" &&
                v !== "Check provider terms",
            ),
        ),
      ].sort())
        add(k, s);
    for (const [k, label] of [
      ["courses", "Courses"],
      ["books", "Books"],
      ["Video lessons", "Video"],
      ["youtube", "YouTube"],
      ["Documentation", "Documentation"],
      ["Practice", "Practice"],
      ["Research & essays", "Research"],
      ["github", "GitHub"],
    ]) {
      const b = button(label, () => {
        $("category").value = val("category") === k ? "" : k;
        update();
      });
      b.dataset.format = k;
      $("quickFormats").append(b);
    }
    for (const [label, topic, cat] of [
      ["All AI resources"],
      ["Start here", "AI literacy"],
      ["Courses", "", "Course"],
      ["Books", "", "books"],
      ["Practice", "", "Practice"],
      ["Free credentials", D.certificate],
    ]) {
      $("aiChoices")?.append(
        button(label, () => {
          reset("ai-learning");
          $("topic").value = topic || "";
          $("category").value = cat || "";
          update();
        }),
      );
    }
    for (const key of fields)
      $(key).addEventListener(key === "search" ? "input" : "change", () => {
        if (key === "track") topics();
        update();
      });
    $("reset").onclick = () => {
      reset(domain);
      $("moreFilters").open = false;
      update();
    };
    $("viewMode").onclick = () => {
      compact = !compact;
      save("view", compact ? "compact" : "grid");
      render();
    };
    for (const [id, delta] of [
      ["prev", -1],
      ["next", 1],
    ])
      $(id).onclick = () => {
        page += delta;
        render();
        $("resources").focus();
        $("resources").scrollIntoView();
      };
  }
  function reset(key) {
    for (const k of fields) $(k).value = "";
    $("track").value = key;
    topics();
    page = 0;
  }
  function fromURL() {
    const params = new URLSearchParams(location.search);
    reset(
      domain ||
        (location.hash === "#ai-learning"
          ? "ai-learning"
          : params.get("domain") || ""),
    );
    for (const k of fields)
      if (k !== "track")
        $(k).value = (params.get(k === "search" ? "q" : k) || "").slice(0, 150);
    $("moreFilters").open = fields.slice(4, -1).some(val);
    render();
  }
  function update() {
    page = 0;
    const params = new URLSearchParams();
    for (const k of fields)
      if (val(k) && !(course && k === "track"))
        params.set(k === "track" ? "domain" : k === "search" ? "q" : k, val(k));
    history.replaceState(
      null,
      "",
      location.pathname + (params.size ? "?" + params : "") + "#library",
    );
    render();
  }
  function format(p, r, cat) {
    if (!cat) return true;
    if (cat === "courses")
      return ["Course", "Course lesson"].includes(p.category);
    if (cat === "books") return ["Book", "Book chapter"].includes(p.category);
    if (cat === "youtube")
      return /^https:\/\/(www\.)?(youtube\.com|youtu\.be)\//.test(r.url);
    if (cat === "github") return r.url.startsWith("https://github.com/");
    return p.category === cat;
  }
  function makeCard(r, p, q) {
    const card = el("article", undefined, "resource panel");
    const h = el("h3");
    h.append(highlight(resourceLink(r), r.title, q));
    card.append(
      el("small", p.category + " · " + byId.get(p.track).name),
      h,
      el("span", r.collection || p.topic, "meta"),
      el("p", r.description),
    );
    if (r.tech) {
      const d = el("details");
      d.append(
        el("summary", "Exercise, costs & license"),
        el("p", r.level + " · " + r.tech + " · " + r.cost),
        el("p", r.exercise),
        el("p", r.license + " — " + r.terms),
        el(
          "small",
          r.verification +
            " · Check current terms and third-party assets before commercial use.",
        ),
      );
      card.append(d);
    }
    const controls = el("div", undefined, "row controls");
    controls.append(resourceLink(r, "Open ↗"));
    for (const [k, label] of [
      ["saved", "Save"],
      ["done", "Complete"],
    ]) {
      const active = has(k, r.id),
        b = button(
          active ? (k === "done" ? "Completed ✓" : "Saved ✓") : label,
          () => {
            read();
            state[k] = has(k, r.id)
              ? state[k].filter((id) => id !== r.id && D.aliases[id] !== r.id)
              : [...state[k], r.id];
            if (save("progress-v2", state))
              notify(
                has(k, r.id)
                  ? label === "Save"
                    ? "Resource saved"
                    : "Marked complete"
                  : "Removed from " + k,
              );
            dashboard();
            render();
            ($(b.id) || $("search")).focus({ preventScroll: true });
          },
          active,
        );
      b.id = k + "-" + r.id;
      controls.append(b);
    }
    card.append(controls);
    return card;
  }
  function render() {
    const q = val("search").trim(),
      track = val("track"),
      topic = val("topic"),
      cat = val("category"),
      personal = val("personal"),
      sort = val("resourceSort");
    if ($("aiIntro")) $("aiIntro").hidden = track !== "ai-learning";
    const chips = $("activeFilters");
    chips.replaceChildren();
    for (const k of fields.slice(0, -1))
      if (val(k) && !(course && k === "track")) {
        const title = $(k).selectedOptions?.[0]?.label || val(k);
        chips.append(
          button(title + " ×", () => {
            $(k).value = "";
            if (k === "track") topics();
            update();
            $("search").focus();
          }),
        );
      }
    for (const b of all("button", $("quickFormats")))
      b.setAttribute("aria-pressed", String(b.dataset.format === cat));
    const rows = [];
    const filters = fields.slice(5, 9).filter(val);
    for (const { r } of rank(docs, q)) {
      if (
        (personal && !has(personal, r.id)) ||
        filters.some((k) => val(k) !== r[k])
      )
        continue;
      const p = r.placements.find(
        (p) =>
          (!track || p.track === track) &&
          (!topic || p.topic === topic) &&
          format(p, r, cat),
      );
      if (p) rows.push({ r, p });
    }
    const order = (id) => (recent.includes(id) ? recent.indexOf(id) : 99);
    if (sort)
      rows.sort(
        (a, b) =>
          (sort === "recent"
            ? order(a.r.id) - order(b.r.id)
            : sort === "unfinished"
              ? Number(has("done", a.r.id)) - Number(has("done", b.r.id))
              : sort === "format"
                ? D.categories.indexOf(a.p.category) -
                  D.categories.indexOf(b.p.category)
                : 0) || a.r.title.localeCompare(b.r.title),
      );
    const count = Math.max(1, Math.ceil(rows.length / 24));
    page = Math.max(0, Math.min(page, count - 1));
    $("prev").disabled = !page;
    $("next").disabled = page === count - 1;
    $("page").textContent = "Page " + (page + 1) + " of " + count;
    $("resultCount").textContent = rows.length + " matching resources";
    $("viewMode").textContent = compact ? "Grid view" : "Compact list";
    const host = $("resources");
    host.replaceChildren();
    let grid, group;
    for (const { r, p } of rows.slice(page * 24, page * 24 + 24)) {
      if (!grid || (sort === "format" && group !== p.category)) {
        group = p.category;
        if (sort === "format") host.append(el("h3", group));
        grid = el("div", undefined, compact ? "compact" : "grid");
        host.append(grid);
      }
      grid.append(makeCard(r, p, q));
    }
    if (!rows.length)
      host.append(
        el("p", "No matches. Try another phrase or reset the filters."),
      );
    const related = $("discovery");
    related.replaceChildren();
    if (q && !cat && !personal && !filters.length)
      for (const { r } of rank(pages, q)
        .filter(({ r }) => !track || r.domain === track)
        .slice(0, 4))
        related.append(highlight(link("", r.url), r.title, q));
    else if (track && !course)
      related.append(
        link(
          "Explore " + byId.get(track).name + " and its pathway →",
          track + ".html",
        ),
      );
  }
  function paths() {
    const t = byId.get(val("roadDomain")),
      box = $("roadSteps");
    box.replaceChildren(el("h2", t.name), el("p", t.prereq));
    const steps = el("ol", undefined, "steps");
    t.steps.forEach((s, i) => {
      const li = el("li");
      li.append(
        el(
          "h3",
          ["First steps", "Foundation", "Practice", "Advanced", "Capstone"][i],
        ),
        el("p", s),
        el(
          "small",
          ["1–2", "4–8", "6–12", "8–16", "12+"][i] + " weeks, estimated",
        ),
      );
      steps.append(li);
    });
    box.append(steps, link("Open " + t.name + " →", t.id + ".html", "primary"));
  }
  function subdomains() {
    const t = byId.get(val("subdomainTrack")),
      box = $("subdomainResults");
    box.replaceChildren(
      el("p", t.topics.length + " topics with active materials"),
    );
    const tags = el("div", undefined, "tags");
    for (const topic of t.topics) {
      const n = resources.filter((r) =>
        r.placements.some((p) => p.track === t.id && p.topic === topic),
      ).length;
      tags.append(
        link(
          topic + " · " + n,
          "?domain=" +
            t.id +
            "&topic=" +
            encodeURIComponent(topic) +
            "#library",
        ),
      );
    }
    box.append(tags);
    if (!["ai-learning", "creative-engineering"].includes(t.id))
      box.append(
        link(
          "Original domain archive ↗",
          "https://github.com/mongwoi-labs/Tohkkhui-Learning-Hub/blob/main/archive/domain-index/" +
            t.id +
            ".md",
        ),
      );
  }
  function network() {
    const box = $("network"),
      graph = el("div", undefined, "graph"),
      info = el("div", undefined, "panel");
    const points = tracks.map((t, i) => {
      const angle = (i % 10) * ((Math.PI * 2) / (i < 10 ? 10 : 7)) - 0.8,
        r = i < 10 ? 42 : 24;
      return [50 + Math.cos(angle) * r, 50 + Math.sin(angle) * r];
    });
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 100 100");
    svg.setAttribute("preserveAspectRatio", "none");
    svg.setAttribute("aria-hidden", "true");
    graph.append(svg);
    box.append(graph, info);
    const buttons = tracks.map((t, i) => {
      const b = button(
        {
          Foundations: "CS",
          Programming: "Code",
          Security: "Secure",
          Thinking: "Think",
          Careers: "Jobs",
          Startups: "Ideas",
          Systems: "Design",
        }[t.short] || t.short,
        () => select(i),
      );
      b.className = t.accent;
      b.title = t.name;
      b.ariaLabel = b.textContent + " · " + t.name;
      b.style.left = points[i][0] + "%";
      b.style.top = points[i][1] + "%";
      graph.append(b);
      for (const j of t.related) {
        const line = document.createElementNS(svg.namespaceURI, "line");
        for (const [k, v] of Object.entries({
          x1: points[i][0],
          y1: points[i][1],
          x2: points[j][0],
          y2: points[j][1],
        }))
          line.setAttribute(k, v);
        line.dataset.from = i;
        svg.append(line);
      }
      return b;
    });
    function select(i) {
      const t = tracks[i];
      buttons.forEach((b, j) =>
        b.setAttribute("aria-pressed", String(i === j)),
      );
      all("line", svg).forEach((l) =>
        l.classList.toggle("selected", Number(l.dataset.from) === i),
      );
      info.replaceChildren(
        el("small", t.count + " resources"),
        el("h3", t.name),
        el("p", t.description),
        el("strong", "First step"),
        el("p", t.steps[0]),
        link("View pathway →", t.id + ".html#roadmap"),
        el("h3", "Related fields"),
      );
      for (const j of t.related)
        info.append(
          button(tracks[j].name, () => {
            select(j);
            buttons[j].focus();
          }),
        );
      info.append(link("Open resources", t.id + ".html#library", "primary"));
    }
    info.setAttribute("aria-live", "polite");
    select(0);
  }
  if (home) {
    let family = "All";
    const filter = () => {
      const q = val("domainQuery").toLowerCase().trim().split(/\s+/);
      let n = 0;
      all("#tracks article").forEach((card, i) => {
        const t = tracks[i],
          txt = [t.name, ...t.topics, t.description].join(" ").toLowerCase();
        card.hidden =
          !(family === "All" || family === t.group) ||
          !q.every((w) => txt.includes(w));
        if (!card.hidden) n++;
      });
      $("domainQueryCount").textContent =
        n === tracks.length ? "" : n + " matching domains";
    };
    for (const name of new Set(["All", ...tracks.map((t) => t.group)])) {
      const b = button(
        name,
        () => {
          family = name;
          all("button", $("families")).forEach((x) =>
            x.setAttribute("aria-pressed", String(b === x)),
          );
          filter();
        },
        name === "All",
      );
      $("families").append(b);
    }
    $("domainQuery").oninput = filter;
    for (const id of ["gridView", "mapView"])
      $(id).onclick = () => {
        const map = id === "mapView";
        $("gridPanel").hidden = map;
        $("network").hidden = !map;
        $("gridView").setAttribute("aria-pressed", String(!map));
        $("mapView").setAttribute("aria-pressed", String(map));
        if (map && !$("network").childElementCount) network();
      };
    for (const t of tracks) {
      add("roadDomain", t.name, t.id);
      add("subdomainTrack", t.name, t.id);
    }
    $("roadDomain").onchange = () => {
      paths();
      $("subdomainTrack").value = val("roadDomain");
      subdomains();
    };
    $("subdomainTrack").onchange = subdomains;
    let loaded = false;
    window.startGuardian = visual;
    function visual() {
      if (
        !loaded &&
        !matchMedia("(max-width:720px)").matches &&
        root.dataset.motion !== "paused" &&
        !navigator.connection?.saveData &&
        "IntersectionObserver" in window &&
        "ResizeObserver" in window
      ) {
        loaded = true;
        const script = el("script");
        script.src = "guardian.js?v=atlas3";
        document.body.append(script);
      }
    }
    matchMedia("(max-width:720px)").addEventListener("change", visual);
    new MutationObserver(visual).observe(root, {
      attributes: true,
      attributeFilter: ["data-motion"],
    });
  }
  if ($("library")) initFilters();
  function route(move = true) {
    const id = location.hash.slice(1);
    if (home) {
      if (id === "method") {
        location.replace("about.html");
        return;
      }
      current =
        {
          paths: "paths",
          subdomains: "paths",
          roadmaps: "paths",
          library: "library",
          "ai-learning": "library",
          dashboard: "dashboard",
          "study-studio": "study-studio",
        }[id] ||
        (new URLSearchParams(location.search).has("domain") && !id
          ? "library"
          : "home");
      for (const section of all("[data-page]"))
        section.hidden = section.dataset.page !== current;
      document.title =
        current === "home"
          ? "TOHKHHUI — The Open Knowledge Ecosystem"
          : (id === "ai-learning"
              ? "Free AI Learning"
              : $(current).querySelector("h1").textContent) + " | TOHKHHUI";
      root.dataset.workspace = current;
      if (current === "paths") {
        paths();
        subdomains();
      }
      if (current === "library") fromURL();
      if (current === "home") window.startGuardian();
      for (const a of all("header nav a")) {
        if (a.hash === "#" + current) a.setAttribute("aria-current", "page");
        else a.removeAttribute("aria-current");
      }
    }
    if (course) {
      fromURL();
      if (id.startsWith("lesson-") && $(id)?.tagName === "DETAILS")
        $(id).open = true;
    }
    dashboard();
    if (move) {
      const target =
        id === "ai-learning" ? $("library") : $(id) || $(current) || $("main");
      if (!target.closest("[hidden]")) {
        if (!target.hasAttribute("tabindex")) target.tabIndex = -1;
        target.focus({ preventScroll: true });
        target.scrollIntoView();
      }
    }
  }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    if (!a) return;
    if (a.dataset.visit) visit(a.dataset.visit);
    a.closest("dialog")?.close();
    if (
      e.defaultPrevented ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      a.target === "_blank" ||
      a.origin !== location.origin
    )
      return;
    const path = (x) => x.replace(/index\.html$/, "");
    if (
      path(a.pathname) !== path(location.pathname) ||
      !a.hash ||
      a.hash === "#main"
    )
      return;
    e.preventDefault();
    history.pushState(null, "", a.href);
    route();
  });
  window.addEventListener("popstate", () => route());
  window.addEventListener("storage", (e) => {
    if (["tohkkhui-progress-v2", "tohkkhui-recent-v1"].includes(e.key)) {
      read();
      dashboard();
      if (course || current === "library") render();
    }
  });
  window.addEventListener("pageshow", (e) => {
    if (e.persisted) {
      read();
      route(false);
    }
  });
  route(Boolean(location.hash));
})();
