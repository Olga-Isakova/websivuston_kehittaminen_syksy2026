const aboutSlides = document.querySelectorAll('.about-slider-item');
let aboutCurrent = 0;

function showAboutSlide(n) {
    // Hide the current text block
    aboutSlides[aboutCurrent].classList.remove('slider-current');

    // After the last block go back to the first, and back
    aboutCurrent = (n + aboutSlides.length) % aboutSlides.length;

    // Show the new one
    aboutSlides[aboutCurrent].classList.add('slider-current');
}

document.querySelector('.about-prev').addEventListener('click', () => showAboutSlide(aboutCurrent - 1));
document.querySelector('.about-next').addEventListener('click', () => showAboutSlide(aboutCurrent + 1));