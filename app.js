import { polyfillsList, entries } from "./polyfills/index.js";

const drawerWrapper = document.getElementById("drawerWrapper");
const drawerBackdrop = document.getElementById("drawerBackdrop");
const drawerOpenBtn = document.getElementById("openDrawerBtn");
const drawerCloseBtn = document.getElementById("closeDrawerBtn");

// Sidebar Drawer Controls
const openDrawer = () => drawerWrapper.classList.add("open");
const closeDrawer = () => drawerWrapper.classList.remove("open");

drawerOpenBtn.addEventListener("click", openDrawer);
drawerCloseBtn.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeDrawer();
});

// Rendering Drawer Routes

const drowerRoutes = polyfillsList.reduce((groups, entry) => {
  const category = entry.category;

  if (!Object.hasOwn(groups, category)) {
    groups[category] = [];
  }

  groups[category].push(entry);
  return groups;
}, {});

const drawerContent = document.getElementById("drawerContent");
let currentRoute = polyfillsList[0].name;

function updateActiveDrawerLink() {
  drawerContent.querySelectorAll("button[data-route]").forEach((routeBtn) => {
    routeBtn.classList.toggle(
      "active",
      routeBtn.dataset.route === currentRoute,
    );
  });
}

for (const [category, entries] of Object.entries(drowerRoutes)) {
  const routesSection = document.createElement("div");

  const routeBtns = entries
    .map((entry) => {
      return `<button data-route=${entry.name}> ${entry.name} </button>`;
    })
    .join(" ");

  routesSection.innerHTML = `<h2> ${category[0].toUpperCase()}${category.slice(1)} </h2> ${routeBtns}`;

  drawerContent.append(routesSection);
}

drawerContent.addEventListener("click", (event) => {
  const routeBtn = event.target.closest("button[data-route]");

  if (!routeBtn) return;
  navigate(routeBtn.dataset.route);
  closeDrawer();
});

const breadcrumbElm = document.getElementById("breadcrumb");

function renderBreadcrumb(route) {
  const entry = entries[route];
  const category = entry?.category
    ? `${entry.category[0].toUpperCase()}${entry.category.slice(1)}`
    : "";

  breadcrumbElm.innerHTML = `
  <ol>
    <li><span>${category}.prototype</span></li>
    <li aria-current="page">${route}</li>
  </ol>
  `;
}

function navigate(route) {
  currentRoute = route;

  updateActiveDrawerLink();
  renderBreadcrumb(route);
}

navigate(currentRoute);
