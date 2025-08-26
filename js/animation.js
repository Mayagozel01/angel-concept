
const slides = document.querySelector('.slides');
const slideList = document.querySelectorAll('.slide');
const thumbnails = document.querySelectorAll('.thumbnail');
const indicators = document.querySelectorAll('.indicator');
let currentIndex = 0;
let autoplayInterval;

function updateCarousel() {
  slides.style.transform = `translateX(-${currentIndex * 100}%)`;

  thumbnails.forEach((thumb, index) => {
    thumb.classList.toggle('active', index === currentIndex);
  });

  indicators.forEach((ind, index) => {
    ind.classList.toggle('active', index === currentIndex);
  });

  thumbnails.forEach(thumb => {
    const progress = thumb.querySelector('.progress');
    progress.style.animation = 'none';
    progress.offsetHeight;
    if (thumb.classList.contains('active')) {
      progress.style.animation = 'progress 6000ms linear forwards';
    }
  });

  indicators.forEach(ind => {
    const progress = ind.querySelector('.progress');
    progress.style.animation = 'none';
    progress.offsetHeight;
    if (ind.classList.contains('active')) {
      progress.style.animation = 'progress 6000ms linear forwards';
    }
  });
}

function goToSlide(index) {
  currentIndex = (index + slideList.length) % slideList.length;
  updateCarousel();
  resetAutoplay();
}

function nextSlide() {
  goToSlide(currentIndex + 1);
}

thumbnails.forEach((thumb, index) => {
  thumb.addEventListener('click', () => goToSlide(index));
});

indicators.forEach((ind, index) => {
  ind.addEventListener('click', () => goToSlide(index));
});

function resetAutoplay() {
  clearInterval(autoplayInterval);
  autoplayInterval = setInterval(nextSlide, 6000); // 6 секунд для автовоспроизведения
}

document.querySelector('.carousel').addEventListener('mouseenter', () => clearInterval(autoplayInterval));
document.querySelector('.carousel').addEventListener('mouseleave', resetAutoplay);

resetAutoplay();