let images = [
    "images/slide1.jpg",
    "images/slide2.jpg",
    "images/slide3.jpg",
    "images/slide4.jpg",
    "images/slide5.jpg",
    "images/slide6.jpg",
    "images/slide7.jpg"
];

let index = 0;
let slide = document.getElementById("slide");

function showSlide() {
    slide.src = images[index];
}

function nextSlide() {
    index = (index + 1) % images.length;
    showSlide();
}

function prevSlide() {
    index = (index - 1 + images.length) % images.length;
    showSlide();
}

// Auto change every 4 seconds
setInterval(nextSlide, 4000);
