// Wait for the page to be ready
window.addEventListener("DOMContentLoaded", () => {

    const slides = document.querySelectorAll(".slide");
    let currentSlide = 0;
    const totalSlides = slides.length;

    function nextSlide() {
        slides[currentSlide].classList.remove("active");
        currentSlide = (currentSlide + 1) % totalSlides;
        slides[currentSlide].classList.add("active");
        document.querySelector(".slider-container").style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    // Auto-play the slider every 3 seconds
    setInterval(nextSlide, 3000);

});
