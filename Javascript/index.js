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