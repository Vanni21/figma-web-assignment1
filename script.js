const header = document.getElementById("header");

/* Sticky header */
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    header.classList.add("sticky");
  } else {
    header.classList.remove("sticky");
  }
});

/* Carousel */
const container = document.querySelector(".carousel-container");

document.getElementById("next").onclick = () => {
  container.scrollLeft += 300;
};

document.getElementById("prev").onclick = () => {
  container.scrollLeft -= 300;
};

/* Scroll animation */
const elements = document.querySelectorAll(".image-layout, .carousel");

window.addEventListener("scroll", () => {
  elements.forEach(el => {
    const position = el.getBoundingClientRect().top;
    const screenHeight = window.innerHeight;

    if (position < screenHeight - 100) {
      el.style.opacity = 1;
      el.style.transform = "translateY(0)";
    }
  });
});