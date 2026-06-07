const params = new URLSearchParams(window.location.search);

const type = params.get("type");

let images = [];

if(type === "enfant"){
    images = [
        "images/enfant1.jpg",
        "images/enfant2.jpg",
        "images/enfant3.jpg"
    ];
}

if(type === "adulte"){
    images = [
        "images/adulte1.jpg",
        "images/adulte2.jpg",
        "images/adulte3.jpg"
    ];
}

if(type === "evenement"){
    images = [
        "images/evenement1.jpg",
        "images/evenement2.jpg",
        "images/evenement3.jpg"
    ];
}

if(type === "mariage"){
    images = [
        "images/mariage1.jpg",
        "images/mariage2.jpg",
        "images/mariage3.jpg"
    ];
}

let current = 0;

const slide = document.getElementById("slide");

if(slide && images.length > 0){
    slide.src = images[0];
}

function nextSlide(){

    current++;

    if(current >= images.length){
        current = 0;
    }

    slide.src = images[current];
}

function prevSlide(){

    current--;

    if(current < 0){
        current = images.length - 1;
    }

    slide.src = images[current];
}

setInterval(() => {

    if(images.length > 0){
        nextSlide();
    }

}, 4000);

function rate(note) {
    const stars = document.querySelectorAll(".star");
    const ratingText = document.getElementById("rating-text");

    stars.forEach((star, index) => {
        if (index < note) {
            star.classList.add("active");
        } else {
            star.classList.remove("active");
        }
    });

    ratingText.textContent = note + "/5";
}