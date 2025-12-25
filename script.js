// Smooth reveal animation on scroll
const sections = document.querySelectorAll("section");

const revealOnScroll = () => {
  const triggerPoint = window.innerHeight - 100;

  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;

    if (sectionTop < triggerPoint) {
      section.style.opacity = "1";
      section.style.transform = "translateY(0)";
    }
  });
};

// Initial hidden state
sections.forEach(section => {
  section.style.opacity = "0";
  section.style.transform = "translateY(30px)";
  section.style.transition = "all 0.6s ease";
});

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);
