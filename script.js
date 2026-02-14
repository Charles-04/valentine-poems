// script.js

let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const totalSlides = slides.length;

function showSlide(index) {
    if (index >= totalSlides) currentSlide = 0;
    if (index < 0) currentSlide = totalSlides - 1;
    document.querySelector('.carousel').style.transform = `translateX(-${currentSlide * 100}%)`;
}

function nextSlide() {
    currentSlide++;
    showSlide(currentSlide);
}

function prevSlide() {
    currentSlide--;
    showSlide(currentSlide);
}

showSlide(currentSlide);

// Optional: Auto-slide every 5 seconds
setInterval(nextSlide, 5000);
const envelope = document.querySelector('.envelope');

envelope.addEventListener('click', () => {
    envelope.classList.toggle('open');
});