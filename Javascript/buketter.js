
const slides = document.querySelectorAll(".carousel_slide");

const prevBtn = document.querySelector(".carousel-btn.prev");
const nextBtn = document.querySelector(".carousel-btn.next");

const caption = document.querySelector(".carousel_caption");

let currentSlide = 0;

function showSlide(){

    slides.forEach(slide=>{
        slide.classList.remove("active","prev","next");
    });

    let prevSlide=(currentSlide - 1 + slides.length)% slides.length;
    let nextSlide=(currentSlide + 1)% slides.length;

    slides[currentSlide].classList.add("active");
    slides[prevSlide].classList.add("prev");
    slides[nextSlide].classList.add("next");

    caption.textContent=slides[currentSlide].dataset.caption;
}

nextBtn.addEventListener("click",function(){
    currentSlide=(currentSlide+1)% slides.length;
    showSlide();
});

prevBtn.addEventListener("click",function(){
    currentSlide=(currentSlide -1+ slides.length) % slides.length;
    showSlide();
});
showSlide();

/****************** HEADER******************/

const burger=document.querySelector("#burger");
const header=document.querySelector("header");

burger.addEventListener("click",()=>{
    header.classList.toggle("menu-open");

const isOpen = header.classList.contains("menu-open");

burger.innerHTML =isOpen ? "x" : "☰";

burger.setAttribute(
    "aria-label",
    isOpen ? "Luk menu" : "Åben menu"
);
});