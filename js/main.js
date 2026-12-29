const slides = document.querySelectorAll(".hero-slide");
const indicators = document.querySelectorAll('.hero-indicator');
const faqItems = document.querySelectorAll(".faq-item");

///////////show slide函数///////////
let current = 0;
function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("is-active", i === index);
  });
  indicators.forEach((btn, i) => {
    btn.classList.toggle("is-active", i === index);
  })
  current = index;
}


/////////////点击跳转///////////
indicators.forEach((btn, i) => {
  btn.addEventListener("click", () => {
    current = i;
    showSlide(current);
    stopAutoplay();
    startAutoplay();
  });
});

/////////////轮播函数开始停止///////////
function nextSlide() {
  showSlide((current + 1) % slides.length);
}

function startAutoplay() {
  console.log("开始");
  timer = setInterval(nextSlide, 5000);
}

function stopAutoplay() {
  console.log("停止");
  clearInterval(timer)
}

let timer;
startAutoplay();



///////////鼠标进入///////////
const hero = document.querySelector(".hero");
hero.addEventListener("mouseenter", stopAutoplay);
hero.addEventListener("mouseleave", startAutoplay);



///////////faq///////////

faqItems.forEach((i) => {
  const button = i.querySelector(".faq-question");

  button.addEventListener("click", () => {
    let isOpen = i.classList.contains("is-open");

    faqItems.forEach((item) => {
      item.classList.remove("is-open");
      item.querySelector(".faq-question").setAttribute("aria-expanded", "false");
    });

    if (!isOpen) {
      i.classList.add("is-open");
      button.setAttribute("aria-expanded", "true");
    }

  });
});


///////////fade-up///////////
document.documentElement.classList.add("js");

const fadeUps = document.querySelectorAll(".fade-up");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("is-visible");
    observer.unobserve(entry.target);
  });
},
  { threshold: 0.15 });

fadeUps.forEach((el) => observer.observe(el));



///////////hamburger///////////
const header = document.querySelector(".site-header");
const hamburger = document.querySelector(".hamburger");

function closeMenu() {
  header.classList.remove("is-open");
  hamburger.setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
}

hamburger.addEventListener("click", () => {
  const isOpen = header.classList.toggle("is-open");
  hamburger.setAttribute("aria-expanded", String(isOpen));
  document.body.style.overflow = isOpen ? "hidden" : "";
});

document.querySelectorAll(".mobile-nav a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});