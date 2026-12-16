const categories = document.querySelectorAll(".category_1, .category_2, .category_3");

const observer = new IntersectionObserver((entries) =>{
    entries.forEach(entry =>{
        if (entry.isIntersecting){
            entry.target.classList.add("show");
            observer.unobserve(entry.target);
        }
    });
}, {
    threshold:0.2
});

categories.forEach(category =>{
    observer.observe(category);
});

/******************** HEADER ***************/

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