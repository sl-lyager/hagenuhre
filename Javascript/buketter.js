const carousel = document.querySelector(".carousel");

const slides = document.querySelectorAll(".carousel_slide");

const prvBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let currentSlide = 0;

function showSlide(){
    slides.forEach((slide,index)=>{
        slide.style.display=index=== currentSlides ? "block":"none";
    });
}

nextBtn.addEventListener("click", function(){
    currentSlide++;
    if(currentSlide>=slides.length){
        currentSlide=0;
    }
    showSlide();
});

prevBtn.addEventListener("click",function(){
    currentSlide--;

    if(currentSlide<0){
        currentSlide= slides.lenght -1;
    }
    showSlide();
});

showSlide();