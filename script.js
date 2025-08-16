let x = document.getElementById("menu");
let menuBtn = document.querySelector(".nav-bar__menu-btn"); 
let closeBtn = document.querySelector(".nav-bar__close-btn");

function openMenu() {
    x.style.display = "block";
    menuBtn.style.display = "none";
    closeBtn.style.display = "block";
}

function closeMenu() {
    x.style.display = "none";
    menuBtn.style.display = "block";
    closeBtn.style.display = "none";
}

window.addEventListener("resize", () => {
    if (window.innerWidth > 975) {
        
        x.style.display = "block";
        menuBtn.style.display = "none";
        closeBtn.style.display = "none";

    } else {
        
        x.style.display = "none";
        menuBtn.style.display = "block";
        closeBtn.style.display = "block";
    }
});

window.addEventListener("scroll", () => {
  const navBar = document.querySelector(".nav-bar");
  const logo = document.getElementById("navLogo");

  if (window.scrollY > 50) {
    navBar.classList.add("scrolled");
    logo.src = "images/logo-black.png"; // path to your black logo
  } else {
    navBar.classList.remove("scrolled");
    logo.src = "images/logo.png"; // path to your white logo
  }
});



const reveals = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.2,
    rootMargin: '0px 0px -50px 0px'
  });

  reveals.forEach(reveal => {
    observer.observe(reveal);
  });