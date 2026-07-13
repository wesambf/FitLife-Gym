const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");
const links = document.querySelectorAll(".nav-links a");


menuBtn.addEventListener("click", function(){

    navLinks.classList.toggle("active");

    if(navLinks.classList.contains("active")){

        menuBtn.textContent = "✖";

    }else{

        menuBtn.textContent = "☰";

    }

});


links.forEach(function(link){

    link.addEventListener("click", function(){

        navLinks.classList.remove("active");
        menuBtn.textContent = "☰";

    });

});
const topBtn = document.querySelector(".top-btn");


window.addEventListener("scroll", function(){

    if(window.scrollY > 400){

        topBtn.style.display = "block";

    }else{

        topBtn.style.display = "none";

    }

});


topBtn.addEventListener("click", function(){

    window.scrollTo({

        top:0,
        behavior:"smooth"

    });

});