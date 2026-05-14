/* ═══════════════════════════════════════════════
   GANESH PORTFOLIO — script.js
   Interactions, animations, effects
═══════════════════════════════════════════════ */

"use strict";

/* ── CUSTOM CURSOR ── */
const cursor = document.getElementById("cursor");
const cursorDot = document.getElementById("cursorDot");
let mouseX = 0,
  mouseY = 0,
  curX = 0,
  curY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + "px";
  cursorDot.style.top = mouseY + "px";
});

const animateCursor = () => {
  curX += (mouseX - curX) * 0.12;
  curY += (mouseY - curY) * 0.12;
  cursor.style.left = curX + "px";
  cursor.style.top = curY + "px";
  requestAnimationFrame(animateCursor);
};
animateCursor();

document
  .querySelectorAll("a, button, .skill-card, .proj-card, .contact-card, .chip")
  .forEach((el) => {
    el.addEventListener("mouseenter", () => cursor.classList.add("hovered"));
    el.addEventListener("mouseleave", () => cursor.classList.remove("hovered"));
  });

/* ── NAV SCROLL ── */
const nav = document.getElementById("nav");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section[id]");

window.addEventListener(
  "scroll",
  () => {
    // scrolled class
    nav.classList.toggle("scrolled", window.scrollY > 60);

    // active link highlight
    let current = "";
    sections.forEach((sec) => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === "#" + current,
      );
    });
  },
  { passive: true },
);

/* ── HAMBURGER / MOBILE NAV ── */
const hamburger = document.getElementById("hamburger");
const mobileNav = document.getElementById("mobileNav");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("open");
  mobileNav.classList.toggle("open");
  document.body.style.overflow = mobileNav.classList.contains("open")
    ? "hidden"
    : "";
});

document.querySelectorAll(".mob-link").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("open");
    mobileNav.classList.remove("open");
    document.body.style.overflow = "";
  });
});

/* ── TYPED TEXT EFFECT ── */
const typedEl = document.getElementById("typedText");
const words = [
  "Software Developer",
  "Full Stack Engineer",
  "React Developer",
  "Python Developer",
  "Problem Solver",
];
let wIdx = 0,
  cIdx = 0,
  deleting = false;

function typeLoop() {
  const word = words[wIdx];

  if (!deleting) {
    typedEl.textContent = word.slice(0, cIdx + 1);
    cIdx++;
    if (cIdx === word.length) {
      deleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
    setTimeout(typeLoop, 80);
  } else {
    typedEl.textContent = word.slice(0, cIdx - 1);
    cIdx--;
    if (cIdx === 0) {
      deleting = false;
      wIdx = (wIdx + 1) % words.length;
      setTimeout(typeLoop, 400);
      return;
    }
    setTimeout(typeLoop, 45);
  }
}
setTimeout(typeLoop, 900);

/* ── SCROLL REVEAL ── */
const revealEls = document.querySelectorAll(".anim-up, .anim-right, .reveal");

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // stagger sibling reveals
        const siblings = [
          ...entry.target.parentElement.querySelectorAll(".reveal"),
        ];
        const idx = siblings.indexOf(entry.target);
        const delay = entry.target.style.transitionDelay
          ? 0
          : Math.min(idx * 80, 400);

        setTimeout(() => entry.target.classList.add("visible"), delay);
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
);

revealEls.forEach((el) => revealObserver.observe(el));

// Trigger hero elements immediately
document.querySelectorAll(".anim-up, .anim-right").forEach((el) => {
  const delay = parseInt(el.className.match(/d(\d)/)?.[1] || 0) * 100;
  setTimeout(() => el.classList.add("visible"), delay + 200);
});

/* ── SKILL BAR ANIMATION ── */
const skillFills = document.querySelectorAll(".sk-fill");

const barObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animated");
        barObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 },
);

skillFills.forEach((fill) => barObserver.observe(fill));

/* ── COUNTER ANIMATION ── */
const counters = document.querySelectorAll(".counter");

const countObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.target);
        const duration = 1500;
        const step = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            entry.target.textContent = target;
            clearInterval(timer);
          } else {
            entry.target.textContent = Math.floor(current);
          }
        }, 16);

        countObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.5 },
);

counters.forEach((counter) => countObserver.observe(counter));

/* ── CONTACT FORM ── */
const form = document.getElementById("contactForm");
const formSuccess = document.getElementById("formSuccess");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const btn = form.querySelector('button[type="submit"]');
  const span = btn.querySelector("span");

  btn.disabled = true;
  span.textContent = "Sending...";
  btn.style.opacity = "0.7";

  // Simulate send (replace with actual fetch/API call)
  setTimeout(() => {
    form.reset();
    btn.disabled = false;
    span.textContent = "Send Message";
    btn.style.opacity = "1";
    formSuccess.classList.add("show");
    setTimeout(() => formSuccess.classList.remove("show"), 4000);
  }, 1800);
});

// Input focus glow
document.querySelectorAll(".fg input, .fg textarea").forEach((input) => {
  input.addEventListener("focus", () => {
    input.parentElement.style.transform = "scale(1.01)";
    input.parentElement.style.transition = "transform 0.2s ease";
  });
  input.addEventListener("blur", () => {
    input.parentElement.style.transform = "";
  });
});

/* ── SMOOTH ANCHOR SCROLL ── */
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", (e) => {
    const target = document.querySelector(link.getAttribute("href"));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
});

/* ── PROJECT CARD TILT ── */
document.querySelectorAll(".proj-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * -6;
    const rotY = ((x - cx) / cx) * 6;

    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-8px)`;
    card.style.transition = "transform 0.05s ease";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
    card.style.transition = "transform 0.4s ease";
  });
});

/* ── SKILL CARD HOVER GLOW ── */
document.querySelectorAll(".skill-card").forEach((card) => {
  card.addEventListener("mousemove", (e) => {
    const rect = card.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    card.style.background = `radial-gradient(circle at ${x}% ${y}%, rgba(0,229,255,0.06), rgba(255,255,255,0.03))`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.background = "";
  });
});

/* ── PARALLAX ORBS ── */
window.addEventListener(
  "scroll",
  () => {
    const sy = window.scrollY;
    const orbs = document.querySelectorAll(".orb");
    if (orbs.length) {
      orbs[0].style.transform = `translateY(${sy * 0.15}px)`;
      orbs[1].style.transform = `translateY(${sy * -0.1}px)`;
    }
  },
  { passive: true },
);

/* ── PAGE LOAD PROGRESS BAR ── */
const progressBar = document.createElement("div");
progressBar.style.cssText = `
  position: fixed; top: 0; left: 0; height: 2px; z-index: 9000;
  background: linear-gradient(90deg, #00e5ff, #bf5af2);
  width: 0%; transition: width 0.1s ease;
  box-shadow: 0 0 10px rgba(0,229,255,0.6);
`;
document.body.appendChild(progressBar);

window.addEventListener(
  "scroll",
  () => {
    const scrollTop = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    progressBar.style.width = progress + "%";
  },
  { passive: true },
);

/* ── CONSOLE EASTER EGG ── */
console.log(
  "%c 👨‍💻 Ganesh — Portfolio ",
  "background: linear-gradient(90deg,#00e5ff,#bf5af2); color: #000; font-size: 18px; font-weight: bold; padding: 8px 16px; border-radius: 4px;",
);
console.log(
  "%c Built with HTML, CSS & Vanilla JS ✨",
  "color: #00e5ff; font-size: 13px; padding: 4px 0;",
);
