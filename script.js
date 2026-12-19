const header = document.querySelector(".site-header");
const year = document.querySelector("[data-year]");
const navLinks = [...document.querySelectorAll('.site-nav a[href^="#"]')];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if (year) {
  year.textContent = new Date().getFullYear();
}

const markActiveSection = () => {
  const headerBottom = Math.max(0, header.getBoundingClientRect().bottom);
  const offset = headerBottom + 24;
  let activeId = sections[0].id;

  for (const section of sections) {
    if (section.getBoundingClientRect().top <= offset) {
      activeId = section.id;
    }
  }

  navLinks.forEach((link) => {
    const isActive = link.hash === `#${activeId}`;
    link.classList.toggle("is-active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  });
};

markActiveSection();
window.addEventListener("scroll", markActiveSection, { passive: true });
window.addEventListener("resize", markActiveSection);
