/* ===================================
   WHEELIO SERVICE CENTER
   script.js
=================================== */

// Navbar shadow on scroll

window.addEventListener("scroll", function () {

const navbar = document.querySelector(".navbar");

if (window.scrollY > 50) {

navbar.classList.add("shadow");

} else {

navbar.classList.remove("shadow");

}

});

// Active Navigation Link

const currentPage = location.pathname.split("/").pop();

document.querySelectorAll(".navbar-nav .nav-link").forEach(link => {

const href = link.getAttribute("href");

if (href === currentPage) {

link.classList.add("active");

}

});

// Smooth Scroll

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

anchor.addEventListener("click", function (e) {

e.preventDefault();

const target = document.querySelector(this.getAttribute("href"));

if (target) {

target.scrollIntoView({

behavior: "smooth"

});

}

});

});

// Booking / Contact Form Validation

const forms = document.querySelectorAll("form");

forms.forEach(form => {

form.addEventListener("submit", function (e) {

e.preventDefault();

if (form.checkValidity()) {

alert("✅ Thank you! Your request has been submitted successfully.");

form.reset();

}

});

});

// Scroll To Top Button

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.id = "topBtn";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.right = "20px";
topBtn.style.bottom = "20px";
topBtn.style.width = "45px";
topBtn.style.height = "45px";
topBtn.style.borderRadius = "50%";
topBtn.style.border = "none";
topBtn.style.background = "#ffc107";
topBtn.style.color = "#000";
topBtn.style.fontSize = "22px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "9999";

window.addEventListener("scroll", function () {

if (window.scrollY > 300) {

topBtn.style.display = "block";

} else {

topBtn.style.display = "none";

}

});

topBtn.addEventListener("click", function () {

window.scrollTo({

top: 0,

behavior: "smooth"

});

});

// Loading Animation

window.addEventListener("load", function () {

document.body.style.opacity = "0";

setTimeout(function () {

document.body.style.transition = "opacity .5s";

document.body.style.opacity = "1";

}, 100);

});

// Footer Year

const year = document.getElementById("year");

if (year) {

year.textContent = new Date().getFullYear();

}