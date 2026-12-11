const slides = document.querySelectorAll('.slideshow-slide');
const captions = document.querySelectorAll('.slideshow-caption');
const bars = document.querySelectorAll('.slideshow-progress span');
let current = 0;

function showSlide(n) {
    // Hide the current slide, caption and bar
    slides[current].classList.remove('slide-current');
    captions[current].classList.remove('slide-current');
    bars[current].classList.remove('slide-current');

    // After the last slide go back to the first, and back
    current = (n + slides.length) % slides.length;

    // Show the new ones
    slides[current].classList.add('slide-current');
    captions[current].classList.add('slide-current');
    bars[current].classList.add('slide-current');
}

document.querySelector('.slideshow-prev').addEventListener('click', () => showSlide(current - 1));
document.querySelector('.slideshow-next').addEventListener('click', () => showSlide(current + 1));

// The bar finished filling: next slide
document.querySelector('.slideshow-progress').addEventListener('animationend', () => showSlide(current + 1));