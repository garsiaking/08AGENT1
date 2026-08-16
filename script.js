(() => {
  const slides = Array.from(document.querySelectorAll(".slide"));
  const dotsContainer = document.getElementById("dots");
  const progressFill = document.getElementById("progressFill");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const currentNumEl = document.getElementById("currentNum");
  const totalNumEl = document.getElementById("totalNum");

  const total = slides.length;
  let current = 0;
  let isAnimating = false;

  totalNumEl.textContent = total;

  slides.forEach((_, i) => {
    const dot = document.createElement("button");
    dot.className = "dot";
    dot.setAttribute("aria-label", `${i + 1}번 슬라이드로 이동`);
    dot.addEventListener("click", () => goTo(i));
    dotsContainer.appendChild(dot);
  });
  const dots = Array.from(dotsContainer.children);

  function revealChildren(slide) {
    const items = slide.querySelectorAll(".reveal");
    items.forEach((el) => el.classList.remove("in"));
    items.forEach((el, i) => {
      setTimeout(() => el.classList.add("in"), 80 + i * 90);
    });
  }

  function render(direction) {
    slides.forEach((slide, i) => {
      slide.classList.remove("active", "prev");
      if (i === current) {
        slide.classList.add("active");
      } else if (i < current) {
        slide.classList.add("prev");
      }
    });

    dots.forEach((dot, i) => dot.classList.toggle("active", i === current));
    progressFill.style.width = `${((current + 1) / total) * 100}%`;
    currentNumEl.textContent = current + 1;
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === total - 1;

    revealChildren(slides[current]);
  }

  function goTo(index) {
    if (isAnimating || index === current || index < 0 || index >= total) return;
    isAnimating = true;
    current = index;
    render();
    setTimeout(() => (isAnimating = false), 650);
  }

  function next() { goTo(current + 1); }
  function prev() { goTo(current - 1); }

  prevBtn.addEventListener("click", prev);
  nextBtn.addEventListener("click", next);

  window.addEventListener("keydown", (e) => {
    if (["ArrowRight", "ArrowDown", " ", "PageDown"].includes(e.key)) {
      e.preventDefault();
      next();
    } else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key)) {
      e.preventDefault();
      prev();
    } else if (e.key === "Home") {
      goTo(0);
    } else if (e.key === "End") {
      goTo(total - 1);
    }
  });

  // Touch / swipe support
  let touchStartX = 0;
  window.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].clientX;
  });
  window.addEventListener("touchend", (e) => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) {
      dx < 0 ? next() : prev();
    }
  });

  // Mouse wheel navigation (throttled)
  let wheelLock = false;
  window.addEventListener(
    "wheel",
    (e) => {
      if (wheelLock) return;
      if (Math.abs(e.deltaY) < 30) return;
      wheelLock = true;
      e.deltaY > 0 ? next() : prev();
      setTimeout(() => (wheelLock = false), 700);
    },
    { passive: true }
  );

  render();
})();
