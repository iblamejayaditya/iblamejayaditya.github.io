/* ==========================================================
   Jayaditya V — Portfolio scripts
   Project dialogs · theme · menu · scroll effects · filters
   ========================================================== */

// ---------- Project details ----------
const projectData = {
  plant: {
    kicker: "FUSION 2026 · 24-hour hardware hackathon · 04–05 Dec 2026",
    title: "PLANT ATM",
    description: "Problem: balcony plants may not get consistent watering because people forget to monitor soil moisture. This 24-hour hackathon prototype (Theme: Smart Home and Consumer Electronics) reads soil moisture with an Arduino and sends the readings to a Python application. A Flask dashboard displays the moisture reading and the plant's status.",
    flow: ["Soil moisture sensor", "Arduino UNO R3", "PySerial", "Python app", "Flask dashboard"],
    points: [
      "Arduino UNO R3 reads a resistive soil moisture sensor",
      "Python and PySerial receive the readings over serial",
      "Flask web dashboard shows the moisture value and plant status",
      "LEDs provide sensor-based status indication"
    ],
    stack: ["Arduino UNO R3", "Resistive soil moisture sensor", "Python", "PySerial", "Flask", "Web dashboard", "LEDs"],
    note: "Scope note: the water pump was not connected in the documented prototype, so automatic watering is not claimed as implemented."
  },
  darkweb: {
    kicker: "CBSE Class XII project · 2026",
    title: "AI POWERED DARK WEB ANALYSIS SYSTEM",
    description: "My Class XII board project. A Python program loads predefined keywords from a CSV file, scans text-based sample data for matching text, and records the findings in a MySQL database for review.",
    flow: ["keywords.csv", "Python script", "Sample text data", "Matches", "MySQL"],
    points: [
      "Predefined keywords stored in a CSV file",
      "Text-based sample data used as input",
      "Matches identified and recorded in MySQL"
    ],
    stack: ["Python", "MySQL", "CSV keyword list", "Text-based sample data"],
    note: "Accuracy note: the project title is kept as submitted. The documented implementation is rule-based keyword matching on sample text — it does not include a trained AI/ML model or a real-time dark-web crawler."
  },
  mapping: {
    kicker: "Smart India Hackathon 2026 · Concept",
    title: "Academia–Industry Skill Mapping Portal",
    description: "A hackathon concept exploring how academic skills could be mapped against industry requirements. The proposal included the following ideas:",
    flow: [],
    points: [
      "AI Skill Digital Twin",
      "Semantic Skill Matching",
      "Multi-Level Verification",
      "Demand Intelligence",
      "Privacy and role-based access control concepts"
    ],
    stack: ["Hackathon concept", "Skill mapping", "EdTech"],
    note: "Presented as a concept/proposal for SIH 2026. It is not a completed or deployed application."
  }
};

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const dialog = $("#project-dialog");
function fillList(el, items, tag) {
  el.replaceChildren(...items.map(text => {
    const node = document.createElement(tag);
    node.textContent = text;
    return node;
  }));
}
$$(".project-open").forEach(button => {
  button.addEventListener("click", () => {
    const data = projectData[button.dataset.project];
    if (!data) return;
    $("#dialog-kicker").textContent = data.kicker;
    $("#dialog-title").textContent = data.title;
    $("#dialog-description").textContent = data.description;
    fillList($("#dialog-flow"), data.flow, "li");
    fillList($("#dialog-points"), data.points, "li");
    fillList($("#dialog-stack"), data.stack, "span");
    $("#dialog-note").textContent = data.note;
    dialog.showModal();
  });
});
$(".dialog-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });

// ---------- Theme toggle ----------
const root = document.documentElement;
const themeToggle = $("#theme-toggle");
function applyTheme(theme) {
  if (theme === "dark") root.setAttribute("data-theme", "dark"); else root.removeAttribute("data-theme");
  const dark = theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(dark));
  themeToggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
  const meta = $('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", dark ? "#0e1913" : "#f6f5ef");
}
applyTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");
themeToggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("jv-theme", next); } catch (e) { /* storage unavailable */ }
});

// ---------- Mobile menu ----------
const menuButton = $(".menu-button");
const menu = $(".nav-menu");
function setMenu(open) {
  menu.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
menuButton.addEventListener("click", () => setMenu(!menu.classList.contains("open")));
$$("a", menu).forEach(a => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && menu.classList.contains("open")) { setMenu(false); menuButton.focus(); }
});

// ---------- Scroll progress + header state ----------
root.classList.add("js");
const header = $("#header");
const progressBar = $("#progress-bar");
function onScroll() {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0) + "%";
  header.classList.toggle("scrolled", window.scrollY > 8);
}
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ---------- Reveal on scroll ----------
const revealItems = $$(".reveal");
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("in"); obs.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  revealItems.forEach(el => io.observe(el));
} else {
  revealItems.forEach(el => el.classList.add("in"));
}

// ---------- Active nav link ----------
const navLinks = $$("a", menu);
if ("IntersectionObserver" in window) {
  const spy = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.classList.toggle("active", l.getAttribute("href") === "#" + entry.target.id));
      }
    });
  }, { rootMargin: "-40% 0px -55% 0px" });
  navLinks.forEach(l => { const s = $(l.getAttribute("href")); if (s) spy.observe(s); });
}

// ---------- Certificate count (always matches the cards) + filters ----------
const certCards = $$(".cert-card");
const certCountEl = $("[data-count-certs]");
if (certCountEl) certCountEl.textContent = certCards.length;

const chips = $$(".chip");
const status = $("#filter-status");
chips.forEach(chip => chip.addEventListener("click", () => {
  const filter = chip.dataset.filter;
  chips.forEach(c => { const on = c === chip; c.classList.toggle("is-active", on); c.setAttribute("aria-pressed", String(on)); });
  let shown = 0;
  certCards.forEach(card => {
    const match = filter === "all" || card.dataset.cat === filter;
    card.hidden = !match;
    if (match) {
      shown++;
      card.classList.remove("enter"); void card.offsetWidth; card.classList.add("enter");
    }
  });
  status.textContent = filter === "all" ? "" : `Showing ${shown} of ${certCards.length} certificates`;
}));

// ---------- Cursor glow on cards + subtle tilt on the profile card ----------
if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
  $$(".glow").forEach(card => card.addEventListener("pointermove", e => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--mx", (e.clientX - r.left) + "px");
    card.style.setProperty("--my", (e.clientY - r.top) + "px");
  }));
  const tilt = $(".tilt");
  if (tilt) {
    tilt.addEventListener("pointermove", e => {
      const r = tilt.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      tilt.style.transform = `perspective(900px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg)`;
    });
    tilt.addEventListener("pointerleave", () => { tilt.style.transform = ""; });
  }
}
