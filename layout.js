// Mobile menu
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("site-nav");

toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
  });
});

// Highlight the nav link for the section on screen
const links = [...nav.querySelectorAll('a[href^="#"]')];
const sections = links
  .map(link => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    links.forEach(link => {
      link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
    });
  });
}, { rootMargin: "-45% 0px -50% 0px" });

sections.forEach(section => observer.observe(section));

// Click-to-play animations (shows a still image until clicked)
document.querySelectorAll(".gif-toggle").forEach(button => {
  const img = button.querySelector("img");
  const badge = button.querySelector(".play-badge");
  button.addEventListener("click", () => {
    const playing = button.classList.toggle("playing");
    img.src = playing ? button.dataset.gif : button.dataset.still;
    badge.textContent = playing ? "❚❚ Pause" : "▶ Play";
    button.setAttribute("aria-label", playing ? "Stop the animation" : "Play the animation");
  });
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();
