const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const expanded = menuToggle.getAttribute("aria-expanded") === "true";
    menuToggle.setAttribute("aria-expanded", String(!expanded));
    navLinks.classList.toggle("open", !expanded);
  });

  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const revealItems = document.querySelectorAll(".reveal");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (prefersReducedMotion || !("IntersectionObserver" in window)) {
  revealItems.forEach((item) => item.classList.add("visible"));
} else {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });

  revealItems.forEach((item, index) => {
    // A small stagger makes groups feel intentional, not robotic.
    item.style.transitionDelay = `${Math.min(index % 4, 3) * 65}ms`;
    observer.observe(item);
  });
}


/* MOBILE CARD POP-IN OBSERVER */

const mobileCards = document.querySelectorAll(
  ".skill-cell, .cap-item, .project-card, .about-note, .education-block, .courses-block, .contact-form"
);

const mobileCardQuery = window.matchMedia("(max-width: 760px)");

if (
  mobileCardQuery.matches &&
  !window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
  "IntersectionObserver" in window
) {
  const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("mobile-card-visible");
        cardObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: "0px 0px -25px 0px"
  });

  mobileCards.forEach((card, index) => {
    card.style.animationDelay = `${(index % 3) * 100}ms`;
    cardObserver.observe(card);
  });
}


/* YASTOUCH — CURSOR PROXIMITY ENGINE */

const proximityCards = document.querySelectorAll(
  ".skill-cell, .cap-item, .project-card, .about-note, .education-block, .courses-block"
);

if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {

  document.addEventListener("mousemove", (event) => {

    proximityCards.forEach((card) => {
      const rect = card.getBoundingClientRect();

      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      const distance = Math.hypot(
        event.clientX - centerX,
        event.clientY - centerY
      );

      const radius = 180;
      const proximity = Math.max(0, 1 - distance / radius);

      card.style.setProperty("--proximity", proximity.toFixed(2));

      card.classList.toggle(
        "proximity-active",
        proximity > 0.15
      );
    });

  });

  document.addEventListener("mouseleave", () => {
    proximityCards.forEach((card) => {
      card.style.setProperty("--proximity", "0");
      card.classList.remove("proximity-active");
    });
  });
}


/* YASTOUCH MOBILE TOUCH PROXIMITY ENGINE */

const touchCards = document.querySelectorAll(
  ".skill-cell, .cap-item, .project-card, .about-note, .education-block, .courses-block"
);

if (window.matchMedia("(max-width: 760px)").matches) {

  const updateTouchProximity = (touch) => {
    touchCards.forEach((card) => {
      const rect = card.getBoundingClientRect();

      const x = Math.max(rect.left, Math.min(touch.clientX, rect.right));
      const y = Math.max(rect.top, Math.min(touch.clientY, rect.bottom));

      const distance = Math.hypot(
        touch.clientX - x,
        touch.clientY - y
      );

      const radius = 150;
      const proximity = Math.max(0, 1 - distance / radius);

      card.style.setProperty(
        "--touch-proximity",
        proximity.toFixed(2)
      );

      card.classList.toggle(
        "touch-proximity-active",
        proximity > 0.05
      );
    });
  };

  const resetTouchProximity = () => {
    touchCards.forEach((card) => {
      card.style.setProperty("--touch-proximity", "0");
      card.classList.remove("touch-proximity-active");
    });
  };

  document.addEventListener("touchstart", (event) => {
    if (event.touches.length) {
      updateTouchProximity(event.touches[0]);
    }
  }, { passive: true });

  document.addEventListener("touchmove", (event) => {
    if (event.touches.length) {
      updateTouchProximity(event.touches[0]);
    }
  }, { passive: true });

  document.addEventListener("touchend", resetTouchProximity, {
    passive: true
  });

  document.addEventListener("touchcancel", resetTouchProximity, {
    passive: true
  });
}


/* YASTOUCH FLOATING DIGITAL MATRIX INTERACTION */
(() => {
  const widget = document.getElementById("ytMatrixWidget");
  if (!widget) return;
  const launcher = widget.querySelector(".yt-matrix-launcher");
  const panel = document.getElementById("ytMatrixPanel");
  const closeButton = widget.querySelector(".yt-matrix-close");
  const grid = document.getElementById("ytMatrixGrid");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let cells = [];

  // A decorative QR-inspired pattern, deliberately not a scannable QR code.
  const size = 13;
  const inFinder = (r, c, top, left) => r >= top && r < top + 5 && c >= left && c < left + 5;
  const finderPixel = (r, c, top, left) => {
    const y = r - top, x = c - left;
    return y === 0 || y === 4 || x === 0 || x === 4 || (y >= 1 && y <= 3 && x >= 1 && x <= 3 && (y === 1 || y === 3 || x === 1 || x === 3));
  };
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const cell = document.createElement("span");
      cell.className = "yt-matrix-cell";
      const finder = inFinder(r,c,0,0) || inFinder(r,c,0,8) || inFinder(r,c,8,0);
      const lit = finder
        ? (inFinder(r,c,0,0) ? finderPixel(r,c,0,0) : inFinder(r,c,0,8) ? finderPixel(r,c,0,8) : finderPixel(r,c,8,0))
        : ((r * 17 + c * 29 + r * c * 7 + (r % 3) * 11) % 13 < 6);
      if (lit) cell.classList.add("is-lit");
      if ((r + c) % 7 === 0) cell.classList.add("is-accent");
      grid.appendChild(cell);
      cells.push(cell);
    }
  }

  const setOpen = (open) => {
    widget.classList.toggle("is-open", open);
    launcher.setAttribute("aria-expanded", String(open));
    panel.setAttribute("aria-hidden", String(!open));
    launcher.setAttribute("aria-label", open ? "Close YasTouch digital matrix" : "Open YasTouch digital matrix");
    if (open) closeButton.focus();
    else launcher.focus();
  };
  launcher.addEventListener("click", () => setOpen(!widget.classList.contains("is-open")));
  closeButton.addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && widget.classList.contains("is-open")) setOpen(false);
  });
  document.addEventListener("click", (event) => {
    if (widget.classList.contains("is-open") && !widget.contains(event.target)) setOpen(false);
  });
  panel.querySelector(".yt-matrix-link").addEventListener("click", () => setOpen(false));

  const lightCells = (clientX, clientY) => {
    const rect = grid.getBoundingClientRect();
    const col = Math.max(0, Math.min(size - 1, Math.floor((clientX - rect.left) / rect.width * size)));
    const row = Math.max(0, Math.min(size - 1, Math.floor((clientY - rect.top) / rect.height * size)));
    cells.forEach((cell, index) => {
      const r = Math.floor(index / size), c = index % size;
      const distance = Math.hypot(r - row, c - col);
      cell.style.opacity = distance < 4 ? String(Math.max(.16, 1 - distance * .19)) : "";
      cell.style.transform = distance < 4 ? `scale(${1 + (4 - distance) * .045})` : "";
    });
  };
  if (!reduceMotion) {
    grid.addEventListener("pointermove", (event) => lightCells(event.clientX, event.clientY));
    grid.addEventListener("pointerleave", () => cells.forEach(cell => { cell.style.opacity = ""; cell.style.transform = ""; }));
    grid.addEventListener("pointerdown", (event) => lightCells(event.clientX, event.clientY));
  }
})();
