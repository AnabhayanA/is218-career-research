
const home = document.currentScript.dataset.home;
const trigger = document.querySelector(".command-trigger");
const header = document.querySelector(".site-header");
const toggle = header.querySelector(".menu-toggle");
const navigation = header.querySelector(".site-nav");
const mobile = window.matchMedia("(max-width: 680px)");

const mastheadTime = document.querySelector(".publication-utility time");

if (mastheadTime) {
  const newarkClock = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    dateStyle: "long",
  });

  function updateMastheadTime() {
    const now = new Date();
    mastheadTime.dateTime = now.toISOString();
    mastheadTime.textContent = newarkClock.format(now);
    window.setTimeout(updateMastheadTime, 60_000 - now.getTime() % 60_000);
  }

  updateMastheadTime();
}

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  toggle.textContent = open ? "Close menu" : "Menu";
  navigation.toggleAttribute("data-open", open);
}

header.setAttribute("data-enhanced", "");
toggle.hidden = false;
toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
mobile.addEventListener("change", () => setMenu(false));
navigation.addEventListener("click", (event) => {
  if (mobile.matches && event.target.closest("a")) setMenu(false);
});
header.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && mobile.matches && navigation.hasAttribute("data-open")) {
    setMenu(false);
    toggle.focus();
  }
});

const researchSections = new Set(["research", "comparison", "design", "evidence", "review", "calculator"]);
const formerSections = {
  experience: "about/#experience",
  leadership: "about/#experience",
  certifications: "about/#certifications",
  lab: "portfolio/projects/iron-flight/",
  ambitions: "#summer-2027",
};

function followFormerHomeAnchor() {
  if (home !== "./") return;
  const section = location.hash.slice(1);
  const destination = researchSections.has(section)
    ? "career-research/#" + section
    : Object.hasOwn(formerSections, section) && formerSections[section];
  if (destination) location.replace(destination);
}

followFormerHomeAnchor();
window.addEventListener("hashchange", followFormerHomeAnchor);

if (trigger && typeof HTMLDialogElement !== "undefined" && typeof HTMLDialogElement.prototype.showModal === "function") {
  const destinations = [
    ["Home", "", "intro"],
    ["Selected work", "#featured", "projects"],
    ["ALPFA NJIT mobile app", "portfolio/projects/alpfa-njit-app/", "react native expo"],
    ["Iron Flight", "portfolio/projects/iron-flight/", "game creative laboratory blender armor 3d"],
    ["Harbor Helpers — Volunteer Coordination", "portfolio/projects/harbor-helpers/", "is218 group customer studio volunteer intake flask sqlite accessibility"],
    ["How the Cookie Crumbles", "portfolio/projects/mcnair-ai/", "mcnair ai llm privacy cookie"],
    ["OOP Calculator", "career-research/#calculator", "python tests ci evidence"],
    ["Research", "ux/", "ux case studies figma diary sleep poke sports betting fitness"],
    ["NJIT Campus Buddy", "ux/njit-campus-buddy/", "journey map persona campus accessibility"],
    ["Life", "life/", "photos photography community"],
    ["About", "about/", "experience leadership next chapter"],
    ["Currently building", "about/#currently-building", "in progress"],
    ["Summer 2027", "about/#summer-2027", "internships future ambitions goals"],
    ["Certifications", "about/#certifications", "credentials azure citi"],
    ["Career research", "career-research/", "is218 employers"],
    ["Creative research and SPEC", "creative-research/#spec", "is218"],
    ["Review 3: Integrated Build", "portfolio/#integrated-build", "is218 portfolio record"],
    ["Review 4: Improve and Hand Off", "portfolio/#improve-and-hand-off", "is218 feedback issue retry"],
    ["All projects", "portfolio/#projects", "project index"],
    ["R\u00e9sum\u00e9", "about/#experience", "resume cv"],
    ["Professional profiles", "portfolio/#profiles", "github linkedin"],
  ];

  const dialog = document.createElement("dialog");
  dialog.id = "quick-find";
  dialog.className = "command-dialog";
  dialog.setAttribute("aria-labelledby", "command-title");
  dialog.innerHTML = `
    <form method="dialog" class="command-heading">
      <h2 id="command-title">Quick find</h2>
      <button type="submit" aria-label="Close quick find">Close</button>
    </form>
    <label for="command-search">Search projects and pages</label>
    <input id="command-search" type="search" autocomplete="off" autofocus />
    <p class="command-status" role="status" hidden>No matching destinations.</p>
    <ul class="command-results"></ul>
  `;
  document.body.append(dialog);
  trigger.hidden = false;
  trigger.setAttribute("aria-controls", dialog.id);

  const search = dialog.querySelector("input");
  const list = dialog.querySelector("ul");
  const status = dialog.querySelector(".command-status");
  const normalize = (text) => text.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
  const entries = destinations.map(([label, path, keywords]) => {
    const item = document.createElement("li");
    const link = document.createElement("a");
    link.href = home + path;
    link.textContent = label;
    item.append(link);
    list.append(item);
    return { item, link, searchable: normalize(label + " " + keywords) };
  });

  function filter() {
    const terms = normalize(search.value.trim()).split(/\s+/);
    for (const { item, searchable } of entries) {
      item.hidden = !terms.every((term) => searchable.includes(term));
    }
    status.hidden = entries.some(({ item }) => !item.hidden);
  }

  function open() {
    if (dialog.open) return;
    search.value = "";
    filter();
    list.scrollTop = 0;
    dialog.showModal();
    search.focus();
  }

  trigger.addEventListener("click", open);
  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      open();
    }
  });
  search.addEventListener("input", filter);

  dialog.addEventListener("keydown", (event) => {
    const links = entries.filter(({ item }) => !item.hidden).map(({ link }) => link);
    if (event.key === "Enter" && event.target === search) {
      event.preventDefault();
      links[0]?.click();
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    if (event.target !== search && !links.includes(event.target)) return;

    event.preventDefault();
    const index = links.indexOf(event.target);
    const nextIndex = index + (event.key === "ArrowDown" ? 1 : -1);
    (links[nextIndex] ?? search).focus();
  });

  list.addEventListener("click", (event) => {
    const link = event.target.closest("a");
    if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    const url = new URL(link.href);
    const samePage = url.pathname === location.pathname ||
      url.pathname + "index.html" === location.pathname;
    const target = samePage && document.getElementById(url.hash.slice(1));
    dialog.close();
    if (target) {
      event.preventDefault();
      location.hash = url.hash;
      target.setAttribute("tabindex", "-1");
      target.focus();
    }
  });
}
