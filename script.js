
//Boton Hamburguesa

const navbar = document.querySelector(".navbar");
const menu = document.querySelector(".mobile");

menu.addEventListener("click", () => {
    navbar.classList.toggle("active");
}); 

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {
    link.addEventListener("click", ()=>{
    navbar.classList.remove("active");
    });
});
