const theme = document.querySelector("button");
const names = { auto: "自动", light: "浅色", dark: "深色" };
let mode = "auto";
try {
  mode = localStorage.getItem("cloud-theme") || mode;
} catch {}
function apply(value) {
  mode = Object.hasOwn(names, value) ? value : "auto";
  document.documentElement.dataset.theme = mode;
  theme.querySelector("span").textContent = names[mode];
  theme.setAttribute("aria-label", "切换主题，当前" + names[mode]);
}
apply(mode);
theme.hidden = false;
theme.onclick = () => {
  apply({ auto: "light", light: "dark", dark: "auto" }[mode]);
  try {
    localStorage.setItem("cloud-theme", mode);
  } catch {}
};
