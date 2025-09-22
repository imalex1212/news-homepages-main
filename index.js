const butgerBar = document.getElementById("burger-bar");
const menu = butgerBar.nextElementSibling;
const X = menu.querySelector("button");

function OpenMenu() {
  butgerBar.classList.add("hidden");
  menu.classList.remove("hidden");
}
function closeMenu() {
  menu.classList.add("hidden");
  butgerBar.classList.remove("hidden");
}

butgerBar.addEventListener("click", OpenMenu);
X.addEventListener("click", closeMenu);
