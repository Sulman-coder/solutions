const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

// Mobile navigation
if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
    });
  });
}

// Automatic copyright year
const year = document.getElementById("year");
if (year) {
  year.textContent = new Date().getFullYear();
}

// Animate service cards when they enter the screen
const serviceCards = document.querySelectorAll(".service-card");
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (serviceCards.length) {
  if ("IntersectionObserver" in window && !reduceMotion) {
    const serviceObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    serviceCards.forEach((card, index) => {
      card.style.transitionDelay = `${Math.min(index % 3, 2) * 100}ms`;
      serviceObserver.observe(card);
    });
  } else {
    serviceCards.forEach((card) => {
      card.classList.add("is-visible");
    });
  }
}

// Contact form: prepare an email draft
const form = document.getElementById("contactForm");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!form.reportValidity()) return;

    const data = new FormData(form);

    const subject = encodeURIComponent(
      "A-Z SOLUTION enquiry: " + data.get("topic")
    );

    const body = encodeURIComponent(
      "Name: " + data.get("name") +
      "\nEmail: " + data.get("email") +
      "\nTopic: " + data.get("topic") +
      "\n\nMessage:\n" +
      (data.get("message") || "No additional message")
    );

    const status = form.querySelector(".form-status");

    if (status) {
      status.textContent =
        "Opening your email app with a prepared draft…";
    }

    window.location.href =
      "mailto:Info@a-zsolution.com?subject=" +
      subject +
      "&body=" +
      body;
  });
}