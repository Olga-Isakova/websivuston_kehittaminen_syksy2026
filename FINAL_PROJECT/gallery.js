const photoButtons = document.querySelectorAll('.photo-open');
const lightbox = document.querySelector('.lightbox');
const lightboxImage = document.querySelector('.lightbox-image');
const lightboxCaption = document.querySelector('.lightbox-caption');
let currentPhoto = 0;

function showPhoto(n) {
    // After the last photo go back to the first, and back
    currentPhoto = (n + photoButtons.length) % photoButtons.length;

    // Copy the picture and its alt text from the grid into the lightbox
    const photo = photoButtons[currentPhoto].querySelector('img');
    lightboxImage.src = photo.src;
    lightboxImage.alt = photo.alt;
    lightboxCaption.textContent = (currentPhoto + 1) + ' / ' + photoButtons.length + ' · ' + photo.alt;
}

// Click on a photo in the grid: open the lightbox with this photo
photoButtons.forEach((button, index) => {
    button.addEventListener('click', () => {
        showPhoto(index);
        lightbox.showModal();
    });
});

document.querySelector('.lightbox-prev').addEventListener('click', () => showPhoto(currentPhoto - 1));
document.querySelector('.lightbox-next').addEventListener('click', () => showPhoto(currentPhoto + 1));
document.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());

// Click on the dark background closes the lightbox too
lightbox.addEventListener('click', (event) => {
    if (event.target === lightbox) {
        lightbox.close();
    }
});