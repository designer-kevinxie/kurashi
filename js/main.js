const slides = document.querySelectorAll(".hero-slide");
const indicators = document.querySelectorAll('.hero-indicator');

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