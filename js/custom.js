// swipper activation
const swiper = new Swiper(".swiper", {
  // Optional parameters
  direction: "horizontal",
  loop: true,
  speed: 400,
  autoplay: {
    delay: 5000,
  },

  // If we need pagination
  pagination: {
    el: ".swiper-pagination",
  },

  // Navigation arrows
  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },

  // And if we need scrollbar
  scrollbar: {
    el: ".swiper-scrollbar",
  },
});

const topmenu = document.querySelector(".topmenu");
window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    topmenu.classList.add("scrollmenu");
  } else {
    topmenu.classList.remove("scrollmenu");
  }
});

// owl carousel
$(".strorySlider").owlCarousel({
  loop: true,
  margin: 0,
  items: 1,
  nav: true,
  navText: [
    '<i class="fas fa-angle-left leftside"></i>',
    '<i class="fas fa-angle-right rightside"></i>',
  ],
  responsiveClass: true,
  responsive: {
    0: {
      items: 1,
    },
    600: {
      items: 1,
    },
    1000: {
      items: 1,
    },
  },
});

// venobox start
new VenoBox({
  selector: ".my-video-links",
});
