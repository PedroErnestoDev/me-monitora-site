const tour = document.querySelector(".tour");
const controls = document.querySelector(".tour-controls");
const [previous, next] = controls.querySelectorAll("button");
const preview = document.querySelector("#telas dialog");
const image = preview.querySelector("img");

function updateControls() {
  previous.disabled = tour.scrollLeft < 1;
  next.disabled = tour.scrollLeft + tour.clientWidth >= tour.scrollWidth - 1;
}

function moveTour(direction) {
  const step = tour.children[1].offsetLeft - tour.children[0].offsetLeft;
  tour.scrollBy({ left: step * direction });
}

previous.onclick = () => moveTour(-1);
next.onclick = () => moveTour(1);
controls.hidden = false;
tour.addEventListener("scroll", updateControls);
window.addEventListener("resize", updateControls);
updateControls();

tour.addEventListener("click", (event) => {
  const link = event.target.closest("a");
  if (!link || !preview.showModal || event.ctrlKey || event.metaKey || event.shiftKey) return;
  event.preventDefault();
  image.src = link.href;
  image.alt = link.querySelector("img").alt;
  preview.showModal();
});
preview.onclick = (event) => {
  if (event.target === preview) preview.close();
};
