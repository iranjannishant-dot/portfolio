document.addEventListener("DOMContentLoaded", function () {

  // ================= MOBILE MENU =================
  const menuToggle = document.querySelector('.menu-toggle');
  const navMenu = document.querySelector('nav ul');

  if (menuToggle) {
    menuToggle.addEventListener('click', function () {
      navMenu.classList.toggle('active');
      menuToggle.querySelector('i').classList.toggle('fa-bars');
      menuToggle.querySelector('i').classList.toggle('fa-times');
    });
  }

  document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function () {
      navMenu.classList.remove('active');
      menuToggle?.querySelector('i')?.classList.add('fa-bars');
      menuToggle?.querySelector('i')?.classList.remove('fa-times');
    });
  });

  // ================= TYPING EFFECT =================
  const texts = [
    "Entry Level Programmer",
        "Technical Enthusiast",
        "Beginner Software Developer"
  ];

  let textIndex = 0;
  let charIndex = 0;
  let isDeleting = false;

  function type() {
    const typingElement = document.querySelector(".typing-text");
    if (!typingElement) return;

    const currentText = texts[textIndex];

    if (isDeleting) {
      typingElement.textContent = currentText.substring(0, charIndex--);
    } else {
      typingElement.textContent = currentText.substring(0, charIndex++);
    }

    let delay = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentText.length) {
      delay = 1500;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      textIndex = (textIndex + 1) % texts.length;
      delay = 500;
    }

    setTimeout(type, delay);
  }

  setTimeout(type, 1000);

  // ===== SIDEBAR ACTIVE LINK ON SCROLL (FIXED) =====

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".sidebar-nav a");

window.addEventListener("scroll", () => {
  let currentSection = "";

  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= window.innerHeight / 2 &&
        rect.bottom >= window.innerHeight / 2) {
      currentSection = section.id;
    }
  });

  navLinks.forEach(link => {
    link.classList.remove("active");
    if (link.getAttribute("href") === `#${currentSection}`) {
      link.classList.add("active");
    }
  });
});

  // ================= SKILLS PROGRESS BAR (FIXED) =================
  const skillSection = document.querySelector("#skills");
  const skillBars = document.querySelectorAll(".skill-bar span");
  let skillsAnimated = false;

  function animateSkills() {
    if (!skillSection || skillsAnimated) return;

    const sectionTop = skillSection.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if (sectionTop < screenHeight - 150) {
      skillBars.forEach(bar => {
        const level = bar.style.getPropertyValue("--level");
        bar.style.width = level;
      });
      skillsAnimated = true;
    }
  }

  window.addEventListener("scroll", animateSkills);
  animateSkills(); // 🔥 IMPORTANT: initial check

  // ================= SMOOTH SCROLL =================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();

      const target = document.querySelector(this.getAttribute('href'));
      if (!target) return;

      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth'
      });
    });
  });

});