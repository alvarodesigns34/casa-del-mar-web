const burger = document.getElementById("burger");
const drawer = document.getElementById("drawer");
burger.addEventListener("click", () => {
  const open = drawer.classList.toggle("open");
  burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  document.body.style.overflow = open ? "hidden" : "";
});
drawer.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    drawer.classList.remove("open");
    document.body.style.overflow = "";
  }),
);
const today = new Date().toLocaleDateString("en-GB", {
  weekday: "long",
  timeZone: "Europe/London",
});
const row = document.querySelector('#hours [data-day="' + today + '"]');
if (row) row.classList.add("today");
