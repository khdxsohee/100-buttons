// 10 categories x 10 variants = 100 buttons
const categories = [
  { id: "solid",    label: "Solid" },
  { id: "outline",  label: "Outline" },
  { id: "ghost",    label: "Ghost" },
  { id: "gradient", label: "Gradient" },
  { id: "3d",       label: "3D" },
  { id: "icon",     label: "Icon" },
  { id: "pill",     label: "Pill" },
  { id: "minimal",  label: "Minimal" },
  { id: "neon",     label: "Neon" },
  { id: "glass",    label: "Glass" },
];

const colorNames = ["blue", "green", "red", "amber", "violet", "pink", "teal", "orange", "gray", "dark"];

const app = document.getElementById("app");
const toast = document.getElementById("toast");

let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1600);
}

function copyCSS(cls) {
  const el = document.createElement("div");
  el.className = `btn ${cls}`;
  el.textContent = "Button";
  document.body.appendChild(el);
  const styles = getComputedStyle(el);
  const props = [
    "background", "color", "border", "border-radius", "padding",
    "font-size", "font-weight", "box-shadow", "text-transform", "letter-spacing",
  ];
  const lines = props
    .map((p) => `${p}: ${styles.getPropertyValue(p)};`)
    .join("\n");
  const css = `.${cls} {\n  ${lines.replace(/\n/g, "\n  ")}\n}`;
  navigator.clipboard.writeText(css).then(() => {
    showToast(`Copied .${cls}`);
  });
  document.body.removeChild(el);
}

categories.forEach((cat) => {
  const section = document.createElement("section");
  section.innerHTML = `<h2>${cat.label}</h2>`;
  const grid = document.createElement("div");
  grid.className = "grid";

  colorNames.forEach((color) => {
    const cls = `btn-${cat.id}-${color}`;
    const cell = document.createElement("div");
    cell.className = "cell";
    const btn = document.createElement("button");
    btn.className = `btn ${cls}`;
    btn.textContent = "Button";
    btn.addEventListener("click", () => copyCSS(cls));
    cell.appendChild(btn);
    grid.appendChild(cell);
  });

  section.appendChild(grid);
  app.appendChild(section);
});