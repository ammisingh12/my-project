// Optional: You can add carousel auto-scroll functionality
const carousel = document.querySelector(".destination-carousel");

let scrollAmount = 0;
setInterval(() => {
  if (carousel) {
    scrollAmount += 250;
    if (scrollAmount >= carousel.scrollWidth - carousel.clientWidth) {
      scrollAmount = 0;
    }
    carousel.scrollTo({
      left: scrollAmount,
      behavior: "smooth",
    });
  }
}, 3000);
