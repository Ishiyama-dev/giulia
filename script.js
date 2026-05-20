document.documentElement.classList.add("js");

const revealButton = document.querySelector("[data-reveal]");
const loveNote = document.querySelector("#love-note");
const reasonsSection = document.querySelector("#motivos");

if (revealButton && loveNote) {
  revealButton.addEventListener("click", () => {
    const isOpen = revealButton.getAttribute("aria-expanded") === "true";

    if (isOpen) {
      reasonsSection?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }

    loveNote.hidden = false;
    loveNote.classList.add("is-open");
    revealButton.setAttribute("aria-expanded", "true");
    revealButton.innerHTML = 'Continuar pela nossa história <span aria-hidden="true">→</span>';

    window.setTimeout(() => {
      loveNote.focus({ preventScroll: true });
      loveNote.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 120);
  });
}

const animatedItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  animatedItems.forEach((item) => observer.observe(item));
} else {
  animatedItems.forEach((item) => item.classList.add("is-visible"));
}
