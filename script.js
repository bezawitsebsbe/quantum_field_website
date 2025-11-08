let currentSlide = 0;
const slides = document.querySelectorAll(".carousel-item");

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}

// Initialize first slide
showSlide(currentSlide);

// Contact Form Validation
document
  .getElementById("contact-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const message = document.getElementById("message").value;

    if (name && email && message) {
      alert("Thank you for your message! We will get back to you soon.");
      this.reset();
    } else {
      alert("Please fill out all fields.");
    }
  });
const container = document.querySelector(".hero .container");
const numAtoms = 20; // Adjust number of atoms as needed

for (let i = 0; i < numAtoms; i++) {
  const atom = document.createElement("div");
  atom.className = "atom";
  // Random initial position within the hero section
  atom.style.left = Math.random() * 100 + "%";
  atom.style.top = Math.random() * 100 + "%";
  // Random movement distance
  atom.style.setProperty("--move-x", Math.random() * 200 - 100 + "vw");
  atom.style.setProperty("--move-y", Math.random() * 200 - 100 + "vh");
  // Random animation duration for varied speed
  atom.style.animationDuration = 5 + Math.random() * 10 + "s";
  container.appendChild(atom);
}
