// ---------- Element references ----------
const nav = document.getElementById("nav");
const menuBtn = document.getElementById("menuBtn");
const links = document.getElementById("links");
const themeBtn = document.getElementById("themeBtn");
const progress = document.getElementById("progress");
const toTop = document.getElementById("toTop");

// ---------- Theme toggle (remembered in localStorage) ----------
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeBtn.textContent = theme === "dark" ? "Light" : "Dark";
}

applyTheme(localStorage.getItem("theme") || "dark");

themeBtn.addEventListener("click", () => {
  const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
  localStorage.setItem("theme", next);
  applyTheme(next);
});

// ---------- Mobile menu ----------
menuBtn.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  menuBtn.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
});

links.querySelectorAll("a").forEach((a) => {
  a.addEventListener("click", () => {
    links.classList.remove("open");
    menuBtn.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// ---------- Scroll: progress bar, navbar border, active link ----------
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll(".links a");

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const height = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (scrollTop / height) * 100 + "%";
  nav.classList.toggle("scrolled", scrollTop > 20);

  let current = "";
  sections.forEach((sec) => {
    if (scrollTop >= sec.offsetTop - 140) current = sec.id;
  });
  navLinks.forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === "#" + current);
  });
});

toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ---------- Typing effect ----------
const phrases = [
  "builds small, complete systems.",
  "enjoys databases and operating systems.",
  "is learning cybersecurity and AI.",
];
const typedEl = document.getElementById("typed");
let phraseIndex = 0;
let charIndex = 0;
let deleting = false;

function type() {
  const phrase = phrases[phraseIndex];
  typedEl.textContent = phrase.slice(0, charIndex);

  if (!deleting && charIndex < phrase.length) {
    charIndex++;
    setTimeout(type, 55);
  } else if (!deleting) {
    deleting = true;
    setTimeout(type, 1600);
  } else if (charIndex > 0) {
    charIndex--;
    setTimeout(type, 28);
  } else {
    deleting = false;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    setTimeout(type, 300);
  }
}
setTimeout(type, 1200);

// ---------- Scroll reveal + counters (IntersectionObserver) ----------
const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal").forEach((el, i) => {
  el.style.transitionDelay = (i % 3) * 90 + "ms";
  revealObserver.observe(el);
});

function countUp(el) {
  const target = Number(el.dataset.count);
  let value = 0;
  const timer = setInterval(() => {
    value++;
    el.textContent = value;
    if (value >= target) clearInterval(timer);
  }, 350);
}
const counterObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      countUp(entry.target);
      observer.unobserve(entry.target);
    }
  });
});
document.querySelectorAll("[data-count]").forEach((el) => counterObserver.observe(el));

// ---------- Project filter ----------
const filterButtons = document.querySelectorAll(".filter");
const projectCards = document.querySelectorAll("#projectGrid .card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;
    projectCards.forEach((card) => {
      card.classList.toggle("hide", filter !== "all" && card.dataset.cat !== filter);
    });
  });
});

// ---------- Contact form validation ----------
const form = document.getElementById("contactForm");
const status = document.getElementById("formStatus");

function setError(field, message) {
  document.getElementById(field + "Err").textContent = message;
  document.getElementById(field).classList.toggle("invalid", message !== "");
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  let valid = true;

  setError("name", "");
  setError("email", "");
  setError("message", "");
  status.textContent = "";

  if (name.length < 2) {
    setError("name", "Enter your name (at least 2 characters).");
    valid = false;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    setError("email", "Enter a valid email like name@example.com.");
    valid = false;
  }
  if (message.length < 10) {
    setError("message", "Write at least 10 characters.");
    valid = false;
  }
  if (!valid) return;

  // No backend on GitHub Pages, so open the visitor's mail app with the message filled in
  const subject = encodeURIComponent("Portfolio message from " + name);
  const body = encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");
  window.location.href = "mailto:msobanm99@gmail.com?subject=" + subject + "&body=" + body;

  status.textContent = "Opening your email app to send the message.";
  form.reset();
});
