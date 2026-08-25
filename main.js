const carouselCards = document.querySelectorAll(".carousel-card");
const carouselPrev = document.getElementById("carousel-prev");
const carouselNext = document.getElementById("carousel-next");

let carouselIndex = 0;
let carouselTimer = null;

function showCarousel(index) {
  const total = carouselCards.length;

  carouselCards.forEach((card) => {
    card.classList.remove(
      "active",
      "is-active",
      "is-prev",
      "is-next",
      "is-far-prev",
      "is-far-next"
    );
  });

  const activeIndex = index;
  const prevIndex = (index - 1 + total) % total;
  const nextIndex = (index + 1) % total;

  carouselCards[activeIndex].classList.add("is-active");
  carouselCards[prevIndex].classList.add("is-prev");
  carouselCards[nextIndex].classList.add("is-next");

  if (total >= 4) {
    const farPrevIndex = (index - 2 + total) % total;
    const farNextIndex = (index + 2) % total;

    carouselCards[farPrevIndex].classList.add("is-far-prev");

    if (farNextIndex !== farPrevIndex) {
      carouselCards[farNextIndex].classList.add("is-far-next");
    }
  }
}

function nextCarousel() {
  carouselIndex =
    (carouselIndex + 1) % carouselCards.length;

  showCarousel(carouselIndex);
}

function prevCarousel() {
  carouselIndex =
    (carouselIndex - 1 + carouselCards.length) %
    carouselCards.length;

  showCarousel(carouselIndex);
}

function startCarouselAutoPlay() {
  stopCarouselAutoPlay();

  carouselTimer = setInterval(() => {
    nextCarousel();
  }, 3500);
}

function stopCarouselAutoPlay() {
  if (carouselTimer) {
    clearInterval(carouselTimer);
    carouselTimer = null;
  }
}

if (carouselPrev) {
  carouselPrev.addEventListener("click", () => {
    prevCarousel();
    startCarouselAutoPlay();
  });
}

if (carouselNext) {
  carouselNext.addEventListener("click", () => {
    nextCarousel();
    startCarouselAutoPlay();
  });
}

showCarousel(0);
startCarouselAutoPlay();
const continueWatching = document.getElementById("continue-watching");

if (continueWatching) {
  continueWatching.addEventListener("click", () => {
    if (typeof gtag === "function") {
      gtag("event", "continue_watching_click", {
        event_category: "engagement",
        event_label: "A_page_to_B_page"
      });
    }
  });
}