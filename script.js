// ------------------- SCROLL TO CONTACT -------------------
function scrollToContact() {
  document.getElementById("contact").scrollIntoView({
    behavior: "smooth",
  });
}

// ------------------- HERO SLIDER -------------------
let currentSlide = 0;
const slides = document.querySelectorAll(".hero-left .slide");

function showSlide(index) {
  slides.forEach((slide) => slide.classList.remove("active"));
  slides[index].classList.add("active");
}

// Auto-slide every 4 seconds
setInterval(() => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
},1000);

// Show the first slide immediately
showSlide(currentSlide);

// ------------------- COUNT-UP NUMBERS -------------------
const counters = document.querySelectorAll(".count");

counters.forEach((counter) => {
  const updateCount = () => {
    const target = +counter.getAttribute("data-target");
    const current = +counter.innerText;
    const increment = target / 200; // Adjust speed

    if (current < target) {
      counter.innerText = Math.ceil(current + increment);
      setTimeout(updateCount, 10);
    } else {
      counter.innerText = target;
    }
  };

  // Only start counting when the counter is visible
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          updateCount();
          observer.unobserve(counter); // Stop observing after counting
        }
      });
    },
    { threshold: 0.5 }
  );

  observer.observe(counter);
});

// ------------------- SERVICE TOGGLE (Optional) -------------------
function toggleService(id) {
  const ul = document.getElementById(id);
  ul.style.display = ul.style.display === "block" ? "none" : "block";
}

// ------------------- FADE-IN ANIMATION -------------------
const faders = document.querySelectorAll(".fade-in");
const appearOptions = { threshold: 0.1 };

const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("show");
    observer.unobserve(entry.target);
  });
}, appearOptions);

faders.forEach((fader) => appearOnScroll.observe(fader));
// GSAP scroll animation for contact form
gsap.registerPlugin(ScrollTrigger);

gsap.from(".contact-container", {
  scrollTrigger: {
    trigger: "#contact",
    start: "top 80%", // when top of #contact reaches 80% of viewport
    toggleActions: "play none none none",
  },
  opacity: 0,
  y: 60, // moves up from 60px below
  duration: 1,
  ease: "power3.out",
});
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

contactForm.addEventListener('submit', function(e) {
  e.preventDefault(); // prevent actual form submission

  // You can replace this with real form submission logic (AJAX)
  formMessage.style.display = 'block';
  formMessage.style.color = '#ffaa00';
  formMessage.innerText = 'Message sent successfully! ✅';

  // Reset form
  contactForm.reset();

  // Remove message after 3s
  setTimeout(() => {
    formMessage.style.display = 'none';
  }, 3000);
});
