/* Lumeth Innovation - site script
   ------------------------------------------------------------------
   EDIT YOUR PRODUCTS HERE. Prices, names and features on every page
   come from this one list.

   image       optional. Upload a screenshot next to this file and put its
               name here, e.g. image: "fintech-lite.jpg". While it is empty
               the site draws an illustration instead.
   stripeLink  optional. Paste a Stripe Payment Link, e.g.
               stripeLink: "https://buy.stripe.com/xxxx". A "Pay by card"
               button then appears for that product.
   ------------------------------------------------------------------ */
const CURRENCY = "USD";

const PRODUCTS = [
  {
    id: "fintech-lite", group: "kits", art: "fintech", price: 49, image: "", stripeLink: "",
    name: "Fintech UI Pack – Lite",
    summary: "Three finance pages and a set of reusable blocks for a quick MVP.",
    details: "A compact starting point for banking, wallet and payment products. Open the HTML files, swap in your own data and ship.",
    features: ["3 HTML pages: Dashboard, Transactions, Profile", "10+ components", "Styled with Tailwind CSS", "Responsive on phone, tablet and desktop"]
  },
  {
    id: "real-estate-pro", group: "kits", art: "estate", price: 29, image: "", stripeLink: "",
    name: "Real Estate UI Kit – Pro",
    summary: "Property listing and admin pages with filter and sort screens.",
    details: "Pages for agencies and property portals, from the public listing grid to the admin side.",
    features: ["20+ property and admin pages", "Filter and sort UI", "HTML, Tailwind CSS and JavaScript", "Blog, pricing and contact pages"]
  },
  {
    id: "real-estate-ultra", group: "kits", art: "ultra", price: 49, image: "", stripeLink: "",
    name: "Real Estate UI Kit – Ultra Pro",
    summary: "A larger component library with full page layouts and the Figma file.",
    details: "For teams building a complete property platform who want to design in Figma and build from matching HTML.",
    features: ["100+ modular components", "20+ page layouts", "Figma file included", "HTML and Tailwind CSS", "Lifetime commercial license"]
  },
  {
    id: "freelancer-os", group: "kits", art: "os", price: 49, image: "", stripeLink: "",
    name: "Freelancer OS Dashboard Pro",
    summary: "Track clients, projects and payments in one browser dashboard.",
    details: "A working dashboard for running a freelance business, written in plain JavaScript so there is nothing to install or compile.",
    features: ["Client manager", "Project and payment tracking", "Light and dark mode", "Vanilla JavaScript with a setup guide"]
  },
  {
    id: "freelancer-ui", group: "kits", art: "freelancer", price: 59, image: "", stripeLink: "",
    name: "Freelancer UI Kit",
    summary: "Twelve-plus dashboard screens for client work, billing and chat.",
    details: "Screens for building a client portal or freelance management product, with the design file to match.",
    features: ["12+ dashboards, including Clients, Calendar, Invoices and Chat", "HTML, Tailwind CSS and JavaScript", "Figma file included"]
  },
  {
    id: "eshop-elite", group: "kits", art: "shop", price: 35, image: "", stripeLink: "",
    name: "E-Shop Elite – E-commerce Template",
    summary: "A storefront template with a cart that remembers what shoppers add.",
    details: "A complete front end for a small online store, ready to connect to the payment service you choose.",
    features: ["HTML, CSS and JavaScript", "Dynamic cart saved in localStorage", "Light and dark toggle", "Compatible with Stripe and Gumroad"]
  },
  {
    id: "admin-pro", group: "kits", art: "admin", price: 99, image: "", stripeLink: "",
    name: "Admin Panel Pro – SaaS UI Kit",
    summary: "The admin side of a SaaS product: charts, account settings and billing.",
    details: "Everything around the edges of a SaaS app that takes time to build well, in modular files you can lift out one at a time.",
    features: ["Chart.js dashboard", "Notifications, settings and profile pages", "Billing section", "Responsive layout", "Tailwind CSS with modular JavaScript"]
  },
  {
    id: "notion-freelancer", group: "notion", art: "nTable", price: 49, image: "", stripeLink: "",
    name: "Freelancer OS for Notion",
    summary: "Manage clients, invoices, tasks and time in one dashboard.",
    details: "A Notion workspace for freelancers, solopreneurs and consultants.",
    features: ["Client and invoice records", "Task list", "Time tracking"]
  },
  {
    id: "notion-student", group: "notion", art: "nCheck", price: 19, image: "", stripeLink: "",
    name: "Student Planner",
    summary: "Organise courses, exams, assignments and routines.",
    details: "One place for a full semester, from class list to exam dates.",
    features: ["Courses and exams", "Assignment tracking", "Routine planner"]
  },
  {
    id: "notion-startup", group: "notion", art: "nBoard", price: 59, image: "", stripeLink: "",
    name: "Startup OS",
    summary: "Track roadmap, team tasks, meetings and launch progress.",
    details: "A shared workspace for a small team getting a product to launch.",
    features: ["Product roadmap", "Team tasks", "Meeting notes", "Launch progress"]
  },
  {
    id: "notion-content", group: "notion", art: "nCal", price: 25, image: "", stripeLink: "",
    name: "Content Calendar",
    summary: "Plan, write and schedule content across platforms.",
    details: "Keep ideas, drafts and publishing dates together in Notion.",
    features: ["Content planning", "Drafting space", "Schedule across platforms"]
  },
  {
    id: "notion-life", group: "notion", art: "nCheck2", price: 39, image: "", stripeLink: "",
    name: "Life Planner",
    summary: "Daily planner, mood, habits and finances in one place.",
    details: "A personal workspace for the day-to-day and the longer view.",
    features: ["Daily planner", "Mood and habit tracking", "Personal finances"]
  },
  {
    id: "notion-agency", group: "notion", art: "nBoard2", price: 69, image: "", stripeLink: "",
    name: "Agency CRM",
    summary: "Client onboarding, task boards, invoicing and retention flows.",
    details: "For small agencies running client work in Notion.",
    features: ["Client onboarding", "Task boards", "Invoicing", "Retention flows"]
  },
  {
    id: "notion-bundle", group: "notion", art: "nBundle", price: 119, image: "", stripeLink: "",
    name: "Notion Template Bundle",
    summary: "All six templates together. Bought one by one they come to $260.",
    details: "Every Notion template on this page in a single purchase.",
    features: ["Freelancer OS for Notion", "Student Planner", "Startup OS", "Content Calendar", "Life Planner", "Agency CRM"]
  }
];

const PAGES = [
  ["Home", "index.html", "start welcome"],
  ["UI Kits", "ui-kits.html", "products templates dashboards buy"],
  ["Custom Website Design", "custom-website-design.html", "web packages pricing blog ecommerce store development"],
  ["Custom Graphics Design", "custom-graphics-design.html", "logo branding social media packages illustration"],
  ["Notion Templates", "notion-templates.html", "planner crm bundle"],
  ["About", "about.html", "team mission company"],
  ["Portfolio", "portfolio.html", "work projects examples"],
  ["Contact", "contact.html", "email phone address hours support app software seo hosting database marketing"],
  ["Refund Policy", "refund-policy.html", "returns money back"],
  ["Privacy Policy", "privacy-policy.html", "data personal information"],
  ["Terms of Use", "terms-of-use.html", "license legal conditions"]
];

/* ---------- Helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const byId = id => PRODUCTS.find(p => p.id === id);
const money = n => "$" + n.toLocaleString("en-US");
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const icon = name => `<svg class="icon" aria-hidden="true"><use href="#i-${name}"></use></svg>`;

/* ---------- Kit illustrations ---------- */
function drawArt(kind) {
  const B = "#0A4FD0", C = "#1FC0DC", G = "#FFC93C", M = "#18A673", P = "#E4577B";
  const r = (x, y, w, h, c = "pv-line", rx = 3) => c[0] === "#"
    ? `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${c}"/>`
    : `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" class="${c}"/>`;
  const t = (x, y, s, size = 12, fill = "") => `<text x="${x}" y="${y}" font-size="${size}" class="pv-t"${fill ? ` style="fill:${fill}"` : ""}>${s}</text>`;
  const c = (x, y, rad, f) => f[0] === "#" ? `<circle cx="${x}" cy="${y}" r="${rad}" fill="${f}"/>` : `<circle cx="${x}" cy="${y}" r="${rad}" class="${f}"/>`;
  const line = (d, col, w = 3) => `<path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const side = (col, on = 0) => r(0, 0, 74, 250, "pv-card", 0) + r(14, 16, 18, 18, col, 5) + r(38, 21, 24, 7, "pv-ink") +
    [0, 1, 2, 3, 4].map(i => (i === on ? r(8, 50 + i * 24, 58, 19, col, 5) : "") + r(16, 56 + i * 24, 7, 7, i === on ? "#ffffff" : "pv-soft", 2) + r(28, 57 + i * 24, 28, 5, i === on ? "#ffffff" : "pv-soft")).join("");
  const house = (x, y, col) => r(x, y, 92, 50, col, 5) + `<path d="M${x + 24} ${y + 42}V${y + 26}L${x + 46} ${y + 10}L${x + 68} ${y + 26}V${y + 42}Z" fill="#fff" opacity=".92"/>` + r(x + 41, y + 29, 10, 13, col, 1);
  const notion = (title, col, body) => r(0, 0, 400, 250, "pv-card", 0) + r(0, 0, 400, 44, col, 0) + r(30, 28, 30, 30, "pv-card", 7) + r(37, 35, 16, 16, col, 4) + t(30, 82, title, 16) + body;
  const board = cols => cols.map((col, i) => r(30 + i * 116, 98, 106, 134, "pv-bg", 6) + r(38 + i * 116, 106, 44, 9, col, 4) +
    Array.from({ length: 3 - (i % 2) }, (_, k) => r(38 + i * 116, 122 + k * 35, 90, 29, "pv-card", 4) + r(45 + i * 116, 130 + k * 35, 58, 5, "pv-ink") + r(45 + i * 116, 140 + k * 35, 34, 4, "pv-soft")).join("")).join("");
  const checks = (done, col) => [0, 1, 2, 3, 4, 5].map(i => {
    const x = 30 + (i % 2) * 176, y = 102 + Math.floor(i / 2) * 43, on = done.includes(i);
    return r(x, y, 164, 34, "pv-bg", 6) + (on ? r(x + 11, y + 10, 14, 14, col, 4) + line(`M${x + 14.500} ${y + 17}l2.500 3l5-6`, "#fff", 1.8) : r(x + 11, y + 10, 14, 14, "pv-card", 4)) + r(x + 35, y + 14, on ? 72 : 94, 6, on ? "pv-soft" : "pv-ink");
  }).join("");

  const art = {
    fintech: () => side(B) + t(90, 30, "Dashboard", 14) + c(380, 25, 9, C) +
      r(90, 44, 140, 80, B, 9) + r(102, 57, 44, 6, "#ffffff") + t(102, 88, "$12,480", 19, "#fff") + r(102, 103, 70, 5, "#7FA9F2") + c(208, 107, 8, G) + c(198, 107, 8, "#ffffff") +
      r(240, 44, 148, 80, "pv-card", 9) + line("M252 106L274 92L294 98L318 74L340 82L374 58", C, 3.500) +
      r(90, 134, 298, 104, "pv-card", 9) + t(102, 153, "Transactions", 11) +
      [0, 1, 2].map(i => c(110, 172 + i * 23, 7, [C, G, M][i]) + r(125, 169 + i * 23, [78, 60, 92][i], 6, "pv-ink") + r(252, 169 + i * 23, 46, 6, "pv-soft") + r(338, 169 + i * 23, 36, 6, i === 1 ? P : M)).join(""),
    estate: () => r(0, 0, 400, 40, "pv-card", 0) + r(16, 12, 16, 16, M, 4) + t(39, 25, "Listings", 13) + r(240, 17, 34, 6, "pv-soft") + r(284, 17, 34, 6, "pv-soft") + r(334, 10, 52, 20, M, 6) +
      r(16, 52, 88, 184, "pv-card", 8) + r(27, 64, 38, 7, "pv-ink") + r(27, 82, 66, 5, "pv-line") + r(27, 82, 40, 5, M) + c(67, 84.500, 6, M) +
      [0, 1, 2, 3, 4].map(i => r(27, 106 + i * 22, 11, 11, i % 2 ? "pv-line" : M, 3) + r(45, 109 + i * 22, 42, 5, "pv-soft")).join("") +
      [0, 1, 2, 3].map(i => { const x = 116 + (i % 2) * 138, y = 52 + Math.floor(i / 2) * 95; return r(x, y, 130, 89, "pv-card", 8) + `<g transform="translate(${x + 8} ${y + 7}) scale(1.24 .98)">${house(0, 0, [M, C, G, B][i])}</g>` + r(x + 10, y + 65, 52, 7, "pv-ink") + r(x + 10, y + 77, 74, 5, "pv-soft") + r(x + 96, y + 65, 24, 7, M); }).join(""),
    ultra: () => r(16, 16, 226, 218, "pv-card", 10) + `<path d="M16 150L90 110L150 160L242 96M96 16L120 128L98 234M16 60L240 200" class="pv-streets" fill="none" stroke="var(--pv-line)" stroke-width="9"/>` +
      [[70, 88, B], [148, 66, P], [186, 150, B], [92, 186, G]].map(([x, y, f]) => `<path d="M${x} ${y + 17}C${x - 18} ${y - 4} ${x - 9} ${y - 17} ${x} ${y - 17}S${x + 18} ${y - 4} ${x} ${y + 17}Z" fill="${f}"/>` + c(x, y - 4, 4.500, "#ffffff")).join("") +
      r(254, 16, 130, 104, "pv-card", 10) + house(273, 26, B) + r(273, 86, 60, 7, "pv-ink") + r(273, 99, 84, 5, "pv-soft") +
      r(254, 130, 130, 104, "pv-card", 10) + [B, C, G, M].map((f, i) => r(266 + i * 28, 142, 21, 21, f, 6)).join("") + r(266, 173, 50, 18, B, 6) + r(322, 173, 50, 18, "pv-bg", 6) + r(266, 200, 106, 6, "pv-line") + r(266, 200, 62, 6, C) + r(266, 215, 80, 6, "pv-soft"),
    os: () => side(C) + t(90, 30, "Clients", 14) + r(336, 14, 52, 20, B, 6) +
      [["pv-ink", 40, B], ["pv-ink", 28, M], ["pv-ink", 34, G]].map((k, i) => r(90 + i * 101, 44, 95, 50, "pv-card", 8) + r(101 + i * 101, 56, 40, 5, "pv-soft") + r(101 + i * 101, 69, k[1], 11, k[2], 3)).join("") +
      r(90, 104, 298, 134, "pv-card", 8) + [102, 200, 272, 334].map(x => r(x, 115, 34, 5, "pv-soft")).join("") +
      [0, 1, 2, 3].map(i => r(90, 128 + i * 27, 298, 1, "pv-line", 0) + c(110, 142 + i * 27, 7, [B, P, C, M][i]) + r(124, 139 + i * 27, [54, 42, 60, 48][i], 6, "pv-ink") + r(200, 139 + i * 27, 50, 6, "pv-soft") + r(272, 135 + i * 27, 42, 14, [M, G, M, P][i], 7) + r(334, 139 + i * 27, 38, 6, "pv-ink")).join(""),
    freelancer: () => r(16, 16, 206, 140, "pv-card", 10) + t(28, 37, "Calendar", 12) +
      Array.from({ length: 28 }, (_, i) => r(28 + (i % 7) * 27, 48 + Math.floor(i / 7) * 25, 22, 20, i === 9 || i === 10 || i === 11 ? B : i === 17 ? G : i === 22 ? C : "pv-bg", 4)).join("") +
      r(16, 166, 206, 68, "pv-card", 10) + t(28, 186, "Invoice", 12) + r(28, 197, 70, 6, "pv-soft") + r(28, 211, 48, 6, "pv-soft") + r(158, 197, 52, 24, M, 6) + t(170, 213, "Paid", 11, "#fff") +
      r(234, 16, 150, 218, "pv-card", 10) + c(254, 37, 9, P) + r(270, 33, 54, 7, "pv-ink") +
      r(246, 60, 92, 34, "pv-bg", 9) + r(256, 70, 68, 5, "pv-soft") + r(256, 80, 44, 5, "pv-soft") + r(280, 104, 92, 34, B, 9) + r(290, 114, 70, 5, "#ffffff") + r(290, 124, 40, 5, "#ffffff") + r(246, 148, 76, 26, "pv-bg", 9) + r(256, 158, 52, 5, "pv-soft") + r(246, 200, 98, 22, "pv-bg", 7) + r(350, 200, 22, 22, B, 7),
    shop: () => r(0, 0, 400, 40, "pv-card", 0) + r(16, 12, 16, 16, P, 4) + t(39, 25, "Shop", 13) + r(180, 11, 130, 18, "pv-bg", 9) + c(376, 20, 9, P) +
      [0, 1, 2, 3].map(i => { const x = 16 + (i % 2) * 122, y = 52 + Math.floor(i / 2) * 95, f = [G, C, P, M][i]; return r(x, y, 112, 87, "pv-card", 8) + r(x + 7, y + 7, 98, 46, f, 6) + [`<path d="M${x + 44} ${y + 45}V${y + 24}H${x + 68}V${y + 45}ZM${x + 50} ${y + 24}a6 6 0 0 1 12 0" fill="none" stroke="#fff" stroke-width="3"/>`, c(x + 56, y + 30, 13, "#ffffff"), r(x + 45, y + 16, 22, 29, "#ffffff", 5), `<path d="M${x + 38} ${y + 44}L${x + 56} ${y + 15}L${x + 74} ${y + 44}Z" fill="#fff"/>`][i] + r(x + 8, y + 61, 50, 6, "pv-ink") + r(x + 8, y + 73, 28, 6, "pv-soft") + r(x + 84, y + 61, 20, 18, B, 5); }).join("") +
      r(262, 52, 122, 182, "pv-card", 8) + t(274, 72, "Cart", 12) + [0, 1].map(i => r(274, 84 + i * 36, 26, 26, [G, P][i], 5) + r(308, 89 + i * 36, 60, 6, "pv-ink") + r(308, 101 + i * 36, 28, 5, "pv-soft")).join("") + r(274, 162, 98, 1, "pv-line", 0) + r(274, 173, 32, 6, "pv-soft") + r(338, 173, 34, 6, "pv-ink") + r(274, 200, 98, 24, B, 7) + t(300, 216, "Checkout", 10, "#fff"),
    admin: () => side(B) + t(90, 30, "Overview", 14) + c(380, 25, 9, P) + c(356, 25, 6, "pv-line") +
      r(90, 44, 190, 118, "pv-card", 9) + [48, 66, 38, 80, 58, 90, 72].map((h, i) => r(104 + i * 24, 150 - h, 15, h, i === 5 ? C : B, 4)).join("") +
      r(290, 44, 98, 118, "pv-card", 9) + `<circle cx="339" cy="94" r="27" fill="none" stroke="var(--pv-line)" stroke-width="12"/><circle cx="339" cy="94" r="27" fill="none" stroke="${B}" stroke-width="12" stroke-dasharray="110 170" transform="rotate(-90 339 94)"/><circle cx="339" cy="94" r="27" fill="none" stroke="${G}" stroke-width="12" stroke-dasharray="32 170" stroke-dashoffset="-110" transform="rotate(-90 339 94)"/>` + r(314, 140, 50, 6, "pv-soft") +
      r(90, 172, 144, 66, "pv-card", 9) + t(102, 192, "Billing", 11) + r(102, 203, 78, 6, "pv-soft") + r(102, 218, 120, 7, "pv-line") + r(102, 218, 84, 7, M) +
      r(244, 172, 144, 66, "pv-card", 9) + [0, 1].map(i => r(256, 185 + i * 24, 60, 6, "pv-ink") + r(350, 181 + i * 24, 26, 14, i ? "pv-line" : B, 7) + c(i ? 357 : 369, 188 + i * 24, 5, "#ffffff")).join(""),
    nTable: () => notion("Freelancer OS", B, [0, 1, 2, 3, 4].map(i => r(30, 98 + i * 27, 340, 1, "pv-line", 0) + r(30, 108 + i * 27, i ? [0, 84, 62, 96, 70][i] : 40, 6, i ? "pv-ink" : "pv-soft") + (i ? r(158, 104 + i * 27, 48, 14, [0, M, G, C, M][i], 7) : r(158, 108, 36, 6, "pv-soft")) + r(240, 108 + i * 27, 46, 6, "pv-soft") + r(322, 108 + i * 27, 40, 6, i ? "pv-ink" : "pv-soft")).join("")),
    nCheck: () => notion("Student Planner", M, checks([0, 1, 3], M)),
    nBoard: () => notion("Startup OS", P, board([P, G, M])),
    nCal: () => notion("Content Calendar", G, Array.from({ length: 21 }, (_, i) => { const x = 30 + (i % 7) * 49, y = 100 + Math.floor(i / 7) * 45, f = { 1: B, 4: P, 8: M, 9: M, 13: C, 16: B, 19: G }[i]; return r(x, y, 45, 41, "pv-bg", 4) + r(x + 5, y + 6, 9, 4, "pv-soft") + (f ? r(x + 5, y + 18, 35, 13, f, 4) : ""); }).join("")),
    nCheck2: () => notion("Life Planner", C, checks([0, 2, 5], C)),
    nBoard2: () => notion("Agency CRM", "#5B4BD6", board([B, "#5B4BD6", C])),
    nBundle: () => r(0, 0, 400, 250, "pv-bg", 0) + [B, M, P, G, C, "#5B4BD6"].map((f, i) => { const x = 28 + (i % 3) * 118, y = 24 + Math.floor(i / 3) * 104; return r(x, y, 108, 96, "pv-card", 8) + r(x, y, 108, 22, f, 8) + r(x, y + 12, 108, 10, f, 0) + r(x + 10, y + 32, 52, 8, "pv-ink") + [0, 1, 2].map(k => r(x + 10, y + 49 + k * 13, 88 - k * 16, 6, "pv-line")).join(""); }).join("")
  };
  return `<svg viewBox="0 0 400 250" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${art[kind]()}</svg>`;
}

const preview = (p, dark) => `<div class="preview${dark ? " dark" : ""}">${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)} screenshot" loading="lazy">` : drawArt(p.art)}</div>`;

/* ---------- Cart and wishlist (saved in this browser) ---------- */
const memory = {};
const store = {
  get(key) {
    let list = memory[key] || [];
    try { list = JSON.parse(localStorage.getItem(key)) || []; } catch (e) { /* storage blocked: use memory */ }
    return Array.isArray(list) ? list.filter(byId) : [];
  },
  set(key, list) {
    memory[key] = list;
    try { localStorage.setItem(key, JSON.stringify(list)); } catch (e) { /* storage blocked: use memory */ }
    refresh();
  }
};
const CART = "lumeth-cart", WISH = "lumeth-wishlist";

function addToCart(id) {
  const cart = store.get(CART);
  if (!cart.includes(id)) store.set(CART, cart.concat(id));
  openDrawer(CART);
}
function removeFrom(key, id) { store.set(key, store.get(key).filter(x => x !== id)); }
function toggleWish(id) {
  const had = store.get(WISH).includes(id);
  if (had) removeFrom(WISH, id); else store.set(WISH, store.get(WISH).concat(id));
  toast(had ? "Removed from wishlist" : "Added to wishlist");
}

function refresh() {
  const cart = store.get(CART), wish = store.get(WISH);
  [["#cart-count", cart, "Cart"], ["#wish-count", wish, "Wishlist"]].forEach(([sel, list, label]) => {
    const el = $(sel);
    el.textContent = list.length;
    el.hidden = !list.length;
    el.parentElement.setAttribute("aria-label", `${label}, ${list.length} ${list.length === 1 ? "item" : "items"}`);
  });
  $$("[data-wish]").forEach(b => b.setAttribute("aria-pressed", wish.includes(b.dataset.wish)));
  $$(".add[data-add]").forEach(b => { b.textContent = cart.includes(b.dataset.add) ? "In cart" : "Add to cart"; });
  if ($("#drawer").open) drawDrawer();
}

/* ---------- Product cards ---------- */
function card(p) {
  return `<article class="product">${preview(p)}
    <div class="product-body">
      <div class="product-top"><h3>${esc(p.name)}</h3>
        <button class="icon-btn wish" type="button" data-wish="${p.id}" aria-pressed="false" aria-label="Save ${esc(p.name)} to wishlist">${icon("heart")}</button></div>
      <p>${esc(p.summary)}</p>
      <div class="price">${money(p.price)} <small>${CURRENCY}, one-time</small></div>
      <div class="product-actions">
        <button class="btn btn-main" type="button" data-order="${p.id}" aria-label="Order ${esc(p.name)}">Order now</button>
        <button class="btn btn-line" type="button" data-details="${p.id}" aria-label="Details for ${esc(p.name)}">Details</button>
        <button class="btn btn-line add" type="button" data-add="${p.id}">Add to cart</button>
      </div>
    </div></article>`;
}
$$("[data-products]").forEach(el => { el.innerHTML = PRODUCTS.filter(p => p.group === el.dataset.products).map(card).join(""); });
$$("[data-art]").forEach(el => { const p = byId(el.dataset.art); el.innerHTML = preview(p); });

/* ---------- Home page showcase ---------- */
const showcase = $("#showcase");
if (showcase) {
  const kits = PRODUCTS.filter(p => p.group === "kits");
  let current = kits[0], dark = false;
  const draw = () => {
    $("#show-name").textContent = current.name;
    $("#show-price").textContent = `${money(current.price)} ${CURRENCY}, one-time purchase`;
    $("#show-art").innerHTML = preview(current, dark);
    $("#show-details").dataset.details = current.id;
    $("#show-theme").setAttribute("aria-label", dark ? "Show preview in light mode" : "Show preview in dark mode");
    $("#show-theme").innerHTML = icon(dark ? "sun" : "moon");
    $$("#show-picker button").forEach(b => b.setAttribute("aria-pressed", b.dataset.kit === current.id));
  };
  $("#show-picker").innerHTML = kits.map(p => `<button type="button" data-kit="${p.id}" aria-label="Preview ${esc(p.name)}">${preview(p)}</button>`).join("");
  $("#show-picker").addEventListener("click", e => { const b = e.target.closest("button"); if (b) { current = byId(b.dataset.kit); draw(); } });
  $("#show-theme").addEventListener("click", () => { dark = !dark; draw(); });
  draw();
}

/* ---------- Dialogs ---------- */
function openDialog(d) {
  $$("dialog[open]").forEach(o => { if (o !== d) o.close(); });
  if (!d.open) d.showModal();
  d.scrollTop = 0;
  document.body.classList.add("locked");
}
$$("dialog").forEach(d => {
  d.addEventListener("close", () => { if (!$("dialog[open]")) document.body.classList.remove("locked"); });
  d.addEventListener("mousedown", e => { if (e.target === d) d.close(); });
});

function openDetails(id) {
  const p = byId(id);
  $("#details-body").innerHTML = `${preview(p)}<div class="pad">
    <div class="modal-head"><h2 id="details-title">${esc(p.name)}</h2><button class="icon-btn" type="button" data-close aria-label="Close">${icon("close")}</button></div>
    <div class="price">${money(p.price)} <small>${CURRENCY}, one-time purchase</small></div>
    <p>${esc(p.details)}</p>
    <ul class="checks">${p.features.map(f => `<li>${esc(f)}</li>`).join("")}</ul>
    ${p.image ? "" : '<p class="note">The picture is an illustration of the kind of screens included, not a screenshot. Email info@lumeth.com.au if you would like to see more before you buy.</p>'}
    <div class="btn-row"><button class="btn btn-main" type="button" data-order="${p.id}">Order now</button><button class="btn btn-line" type="button" data-add="${p.id}">Add to cart</button></div></div>`;
  openDialog($("#details"));
}

let orderFromCart = false;
function openOrder(ids, fromCart) {
  const items = ids.map(byId).filter(Boolean);
  if (!items.length) return;
  orderFromCart = !!fromCart;
  const total = items.reduce((s, p) => s + p.price, 0);
  const form = $("#order-form");
  form.elements.product.value = items.map(p => `${p.name} (${money(p.price)} ${CURRENCY})`).join("; ");
  form.elements.total.value = `${money(total)} ${CURRENCY}`;
  setStatus(form, "", "");
  $("#order-summary").innerHTML = items.map(p => `<li><span>${esc(p.name)}</span><span>${money(p.price)}</span></li>`).join("") + `<li class="total"><span>Total</span><span>${money(total)} ${CURRENCY}</span></li>`;
  const link = items.length === 1 && /^https:\/\//.test(items[0].stripeLink) ? items[0].stripeLink : "";
  $("#order-pay").hidden = !link;
  if (link) $("#order-pay a").href = link;
  openDialog($("#order"));
}

function drawDrawer() {
  const key = $("#drawer").dataset.key, isCart = key === CART, items = store.get(key).map(byId);
  $("#drawer-title").textContent = isCart ? "Your cart" : "Your wishlist";
  $("#drawer-list").innerHTML = items.length
    ? "<ul>" + items.map(p => `<li>${preview(p)}<div><strong>${esc(p.name)}</strong>${isCart ? "" : `<button class="link" type="button" data-add="${p.id}">Add to cart</button>`}
        <button class="link" type="button" data-remove="${p.id}" aria-label="Remove ${esc(p.name)}">Remove</button></div><span>${money(p.price)}</span></li>`).join("") + "</ul>"
    : `<div class="empty"><p>${isCart ? "Your cart is empty. Add a kit or template to order it here." : "Nothing saved yet. Use the heart on any product to keep it here."}</p><a class="btn btn-main" href="ui-kits.html">Browse UI kits</a></div>`;
  $("#drawer-foot").hidden = !isCart || !items.length;
  $("#drawer-total").textContent = `${money(items.reduce((s, p) => s + p.price, 0))} ${CURRENCY}`;
}
function openDrawer(key) { $("#drawer").dataset.key = key; drawDrawer(); openDialog($("#drawer")); }

/* ---------- Search ---------- */
function search(q) {
  const words = q.toLowerCase().split(/\s+/).filter(Boolean);
  const hit = text => words.every(w => text.toLowerCase().includes(w));
  const found = PRODUCTS.filter(p => hit([p.name, p.summary, p.features.join(" "), p.group === "kits" ? "ui kit" : "notion template"].join(" ")));
  const pages = PAGES.filter(p => hit(p[0] + " " + p[2]));
  $("#results").innerHTML = found.length || pages.length
    ? found.map(p => `<button type="button" data-details="${p.id}">${esc(p.name)}<span>${money(p.price)} ${CURRENCY}</span></button>`).join("") + pages.map(p => `<a href="${p[1]}">${p[0]}<span>Page</span></a>`).join("")
    : `<p class="empty">No matches for “${esc(q)}”. Try “dashboard”, “logo” or “Notion”.</p>`;
}
$("#search-input").addEventListener("input", e => search(e.target.value));
$("#search form").addEventListener("submit", e => { e.preventDefault(); const first = $("#results button, #results a"); if (first) first.click(); });

/* ---------- Clicks ---------- */
document.addEventListener("click", e => {
  const b = e.target.closest("button, a");
  if (!b) return;
  const d = b.dataset;
  if (d.details) openDetails(d.details);
  else if (d.order) openOrder([d.order]);
  else if (d.add) addToCart(d.add);
  else if (d.wish) toggleWish(d.wish);
  else if (d.remove) removeFrom($("#drawer").dataset.key, d.remove);
  else if ("close" in d) b.closest("dialog").close();
  else if (b.id === "open-cart") openDrawer(CART);
  else if (b.id === "open-wish") openDrawer(WISH);
  else if (b.id === "checkout") openOrder(store.get(CART), true);
  else if (b.id === "open-search") { openDialog($("#search")); search($("#search-input").value); $("#search-input").focus(); }
  else if (d.package) {
    const select = $("select[name=product]");
    select.value = d.package;
    $("#enquiry").scrollIntoView();
    select.focus({ preventScroll: true });
  }
});

const menuBtn = $(".menu-btn"), nav = $(".nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
  menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

/* ---------- Quick message popup ---------- */
const chat = $("#chat"), chatBtn = $("#chat-btn");
function setChat(open) {
  chat.hidden = !open;
  chatBtn.setAttribute("aria-expanded", open);
  if (open) $("input[name=name]", chat).focus(); else chatBtn.focus();
}
chatBtn.addEventListener("click", () => setChat(chat.hidden));
$("#chat-close").addEventListener("click", () => setChat(false));
document.addEventListener("keydown", e => { if (e.key === "Escape" && !chat.hidden && !$("dialog[open]")) setChat(false); });

/* ---------- Forms (Web3Forms) ---------- */
function setStatus(form, kind, text) {
  const el = $(".form-status", form);
  el.className = "form-status " + kind;
  el.textContent = text;
}
$$("form.web3form").forEach(form => {
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const btn = $("button[type=submit]", form), label = btn.textContent;
    btn.disabled = true;
    btn.textContent = "Sending...";
    setStatus(form, "", "");
    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form)
      });
      if (!response.ok) throw new Error("Web3Forms returned " + response.status);
      form.reset();
      setStatus(form, "ok", "Message sent! We'll get back to you soon.");
      if (form.id === "order-form" && orderFromCart) { orderFromCart = false; store.set(CART, []); }
    } catch (err) {
      setStatus(form, "err", "Your message wasn't sent. Please try again, or email info@lumeth.com.au.");
    } finally {
      btn.disabled = false;
      btn.textContent = label;
    }
  });
});

/* A service link such as contact.html?topic=SEO starts the message for the visitor */
const topic = new URLSearchParams(location.search).get("topic");
const mainMessage = $("#contact-form textarea[name=message]");
if (topic && mainMessage) mainMessage.value = `I'd like to ask about ${topic.slice(0, 60)}.\n\n`;

let toastTimer;
function toast(text) {
  const el = $("#toast");
  el.textContent = text;
  el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.hidden = true; }, 2400);
}

window.addEventListener("storage", refresh);
refresh();
