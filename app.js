/* ── Mercator projection ── */
function project(lat, lng, W, H) {
  W = W || 1000; H = H || 500;
  const x = (lng + 180) / 360 * W;
  const r = lat * Math.PI / 180;
  const y = H / 2 - (W / (2 * Math.PI)) * Math.log(Math.tan(Math.PI / 4 + r / 2));
  return [x, Math.max(0, Math.min(H, y))];
}

/* SA inset: shows SA centered at roughly lat -29, lng 25.5, scale ~8x */
const SA_CFG = {
  cx: 138, cy: 338,   /* inset center in SVG coords */
  w: 240, h: 200,     /* inset box size */
  originLat: -29, originLng: 25.5,
  scale: 18           /* pixels per degree approx */
};

function projectSA(lat, lng) {
  const dlat = lat - SA_CFG.originLat;
  const dlng = lng - SA_CFG.originLng;
  const x = SA_CFG.cx + dlng * SA_CFG.scale;
  const y = SA_CFG.cy - dlat * SA_CFG.scale * 1.2;
  return [x, y];
}

/* ── State ── */
let activeScope = "all";
let activeCap = null;
let activeDotEl = null;
let currentGroup = null;

const scopeColor = { national: "#1a5c9e", african: "#1a7a4a", international: "#8b3a9e" };

/* ── SVG helpers ── */
const SVG_NS = "http://www.w3.org/2000/svg";
function el(tag, attrs) {
  const e = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs || {})) e.setAttribute(k, v);
  return e;
}

/* ── Droplet path: tip at (cx, cy+h), body above ── */
function dropletPath(cx, cy, w, h) {
  const rx = w / 2;
  const bodyH = h * 0.6;
  const bodyTop = cy;
  const bodyBot = cy + bodyH;
  const tipY = cy + h;
  return `M${cx},${tipY} C${cx - rx * 0.6},${bodyBot} ${cx - rx},${bodyBot - bodyH * 0.2} ${cx - rx},${bodyTop + bodyH * 0.3} A${rx},${rx * 0.9} 0 1 1 ${cx + rx},${bodyTop + bodyH * 0.3} C${cx + rx},${bodyBot - bodyH * 0.2} ${cx + rx * 0.6},${bodyBot} ${cx},${tipY}Z`;
}

/* ── Load world map ── */
async function loadWorld() {
  try {
    const res = await fetch("https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json");
    const world = await res.json();
    const countries = topojson.feature(world, world.objects.countries);
    const landLayer = document.getElementById("land-layer");
    countries.features.forEach(f => {
      const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
      polys.forEach(poly => poly.forEach(ring => {
        let d = "";
        ring.forEach((pt, i) => {
          const [x, y] = project(pt[1], pt[0]);
          d += (i === 0 ? "M" : "L") + x.toFixed(1) + "," + y.toFixed(1);
        });
        d += "Z";
        const path = el("path", { d });
        landLayer.appendChild(path);
      }));
    });

    /* SA inset land */
    buildSAInset(countries);
  } catch (e) {
    console.warn("World tiles failed:", e);
  }
  buildDroplets();
  updateStats();
}

/* ── SA inset ── */
function buildSAInset(countries) {
  const SA_IDS = new Set(["710"]); /* South Africa */
  const group = document.getElementById("sa-inset-group");
  const pad = 10;
  const { cx, cy, w, h } = SA_CFG;
  const x0 = cx - w / 2, y0 = cy - h / 2;

  /* background rect */
  const bg = el("rect", { x: x0 - pad, y: y0 - pad, width: w + pad * 2, height: h + pad * 2, rx: 8, class: "sa-inset-bg" });
  group.appendChild(bg);

  /* label */
  const lbl = el("text", { x: x0 - pad + 8, y: y0 - pad + 13, "font-family": "DM Sans, sans-serif", "font-size": "8", fill: "#4a7ea0", "font-weight": "500" });
  lbl.textContent = "South Africa (detail)";
  group.appendChild(lbl);

  /* clip path */
  const clipId = "sa-clip";
  const defs = document.createElementNS(SVG_NS, "defs");
  const clip = document.createElementNS(SVG_NS, "clipPath");
  clip.setAttribute("id", clipId);
  const clipRect = el("rect", { x: x0 - pad, y: y0 - pad, width: w + pad * 2, height: h + pad * 2, rx: 8 });
  clip.appendChild(clipRect);
  defs.appendChild(clip);
  group.appendChild(defs);

  const landG = el("g", { "clip-path": `url(#${clipId})` });

  countries.features.forEach(f => {
    const id = f.id ? String(f.id) : "";
    if (!SA_IDS.has(id)) return;
    const polys = f.geometry.type === "Polygon" ? [f.geometry.coordinates] : f.geometry.coordinates;
    polys.forEach(poly => poly.forEach(ring => {
      let d = "";
      ring.forEach((pt, i) => {
        const [x, y] = projectSA(pt[1], pt[0]);
        d += (i === 0 ? "M" : "L") + x.toFixed(1) + "," + y.toFixed(1);
      });
      d += "Z";
      const path = el("path", { d, class: "sa-inset-land" });
      landG.appendChild(path);
    }));
  });

  group.appendChild(landG);

  /* border */
  const border = el("rect", { x: x0 - pad, y: y0 - pad, width: w + pad * 2, height: h + pad * 2, rx: 8, class: "sa-inset-border" });
  group.appendChild(border);
}

/* ── Build droplets ── */
function buildDroplets() {
  const dotsLayer = document.getElementById("dots-layer");
  dotsLayer.innerHTML = "";
  const tooltip = document.getElementById("tooltip");
  const svg = document.getElementById("world-svg");

  PROVINCE_GROUPS.forEach((grp, i) => {
    const isNational = grp.scope === "national";
    const [bx, by] = isNational ? projectSA(grp.lat, grp.lng) : project(grp.lat, grp.lng);
    const color = scopeColor[grp.scope];
    const dw = isNational ? 14 : 18;
    const dh = isNational ? 18 : 24;
    const cx = bx;
    const cy = by - dh;

    const g = el("g", { class: "drop-group", "data-index": i, "data-scope": grp.scope, tabindex: "0", role: "button", "aria-label": grp.label });

    const drop = el("path", { d: dropletPath(cx, cy, dw, dh), fill: color, "fill-opacity": "0.92", stroke: "#fff", "stroke-width": "1.2", class: "drop-shape" });
    g.appendChild(drop);

    if (grp.partners.length > 1) {
      const countTxt = el("text", { x: cx, y: cy + dh * 0.32, class: "drop-count" });
      countTxt.textContent = grp.partners.length;
      g.appendChild(countTxt);
    }

    dotsLayer.appendChild(g);

    g.addEventListener("mouseenter", e => {
      const rect = svg.getBoundingClientRect();
      const scaleX = rect.width / 1000, scaleY = rect.height / 500;
      tooltip.textContent = grp.label + " · " + grp.partners.length + " partner" + (grp.partners.length !== 1 ? "s" : "");
      tooltip.classList.add("show");
      tooltip.style.left = (bx * scaleX + rect.left - document.getElementById("map-wrap").getBoundingClientRect().left - tooltip.offsetWidth / 2) + "px";
      tooltip.style.top  = ((cy - 4) * scaleY + rect.top - document.getElementById("map-wrap").getBoundingClientRect().top - 30) + "px";
    });
    g.addEventListener("mouseleave", () => tooltip.classList.remove("show"));
    g.addEventListener("click", () => openGroup(i, g));
    g.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") openGroup(i, g); });
  });

  applyFilters();
}

/* ── Open group panel ── */
function openGroup(index, dotEl) {
  if (activeDotEl) activeDotEl.classList.remove("active");
  activeDotEl = dotEl;
  dotEl.classList.add("active");
  currentGroup = PROVINCE_GROUPS[index];

  const badge = document.getElementById("panel-badge");
  badge.textContent = currentGroup.scope.charAt(0).toUpperCase() + currentGroup.scope.slice(1);
  badge.className = currentGroup.scope;

  document.getElementById("panel-title").textContent = currentGroup.label;
  document.getElementById("panel-subtitle").textContent = currentGroup.partners.length + " partner institution" + (currentGroup.partners.length !== 1 ? "s" : "");

  document.getElementById("partner-detail").classList.add("hidden");
  buildPartnerList(currentGroup.partners);
  document.getElementById("panel").classList.remove("hidden");
}

function buildPartnerList(partners) {
  const list = document.getElementById("partner-list");
  list.innerHTML = "";
  partners.forEach((p, i) => {
    const row = document.createElement("div");
    row.className = "p-row";
    const caps = [p.cb && "cb", p.kd && "kd", p.rdi && "rdi"].filter(Boolean);
    const capLabels = { cb: "Capacity Building", kd: "Knowledge", rdi: "RD&I" };
    row.innerHTML = `<span class="p-num">${i + 1}</span><div class="p-info"><div class="p-name">${p.name}</div><div class="p-caps">${caps.map(c => `<span class="cap-dot ${c}">${capLabels[c]}</span>`).join("")}</div></div><span class="p-arrow">›</span>`;
    row.addEventListener("click", () => openDetail(p));
    list.appendChild(row);
  });
  document.getElementById("partner-list").style.display = "";
}

function openDetail(p) {
  document.getElementById("partner-list").style.display = "none";
  const det = document.getElementById("partner-detail");
  det.classList.remove("hidden");
  document.getElementById("detail-name").textContent = p.name;

  const caps = document.getElementById("detail-caps");
  caps.innerHTML = "";
  const capDefs = [{ key: "cb", label: "Capacity Building" }, { key: "kd", label: "Knowledge Dissemination" }, { key: "rdi", label: "RD&I" }];
  capDefs.forEach(c => {
    if (p[c.key]) {
      const s = document.createElement("span");
      s.className = "cap-dot " + c.key;
      s.textContent = c.label;
      caps.appendChild(s);
    }
  });

  document.getElementById("detail-notes").textContent = p.notes;
  const link = document.getElementById("detail-link");
  if (p.url && p.url !== "#") { link.href = p.url; link.classList.remove("hidden"); }
  else { link.classList.add("hidden"); }
}

document.getElementById("back-btn").addEventListener("click", () => {
  document.getElementById("partner-detail").classList.add("hidden");
  document.getElementById("partner-list").style.display = "";
  if (currentGroup) buildPartnerList(currentGroup.partners);
});

document.getElementById("panel-close").addEventListener("click", () => {
  document.getElementById("panel").classList.add("hidden");
  if (activeDotEl) { activeDotEl.classList.remove("active"); activeDotEl = null; }
});

/* ── Filters ── */
document.querySelectorAll(".filter-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeScope = btn.dataset.scope;
    applyFilters(); updateStats();
  });
});

document.querySelectorAll(".cap-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const cap = btn.dataset.cap;
    if (activeCap === cap) {
      activeCap = null;
      document.querySelectorAll(".cap-btn").forEach(b => b.classList.remove("active"));
    } else {
      activeCap = cap;
      document.querySelectorAll(".cap-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    }
    applyFilters(); updateStats();
  });
});

function groupVisible(grp) {
  const scopeOk = activeScope === "all" || grp.scope === activeScope;
  const capOk = !activeCap || grp.partners.some(p => p[activeCap]);
  return scopeOk && capOk;
}

function applyFilters() {
  document.querySelectorAll(".drop-group").forEach(dot => {
    const i = parseInt(dot.dataset.index);
    dot.style.display = groupVisible(PROVINCE_GROUPS[i]) ? "" : "none";
  });
}

function updateStats() {
  const vis = PROVINCE_GROUPS.filter(groupVisible);
  const total = vis.reduce((s, g) => s + g.partners.length, 0);
  const nat   = vis.filter(g => g.scope === "national").reduce((s, g) => s + g.partners.length, 0);
  const afr   = vis.filter(g => g.scope === "african").reduce((s, g) => s + g.partners.length, 0);
  const intl  = vis.filter(g => g.scope === "international").reduce((s, g) => s + g.partners.length, 0);
  document.getElementById("s-total").textContent = total;
  document.getElementById("s-nat").textContent   = nat;
  document.getElementById("s-afr").textContent   = afr;
  document.getElementById("s-intl").textContent  = intl;
}

loadWorld();