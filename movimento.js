const stage = document.querySelector(".phone-stage");
const phone = stage.querySelector(".hero-phone");
const allowTilt = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");

function centerPhone() {
  phone.style.removeProperty("transform");
}

function tiltPhone(event) {
  if (event.pointerType !== "mouse") return;
  const bounds = stage.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width - 0.5;
  const y = (event.clientY - bounds.top) / bounds.height - 0.5;
  phone.style.transform = `rotateX(${-y * 10}deg) rotateY(${x * 16}deg)`;
}

function configureTilt() {
  if (allowTilt.matches) {
    stage.addEventListener("pointermove", tiltPhone);
  } else {
    stage.removeEventListener("pointermove", tiltPhone);
    centerPhone();
  }
}

stage.addEventListener("pointerleave", centerPhone);
allowTilt.addEventListener("change", configureTilt);
configureTilt();

// Reveal each block once. Content stays visible without JavaScript.
if ("IntersectionObserver" in window && matchMedia("(prefers-reduced-motion: no-preference)").matches) {
  const entrance = new IntersectionObserver((entries, observer) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("entered");
        observer.unobserve(entry.target);
      }
    }
  });
  document.querySelectorAll(".section, footer").forEach(block => entrance.observe(block));
}
