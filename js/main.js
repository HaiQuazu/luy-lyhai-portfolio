// Luy Lyhai portfolio - JavaScript
// One file for all four pages. Every page links it in
// the head like this: <script src="js/main.js" defer>
// defer means: read the HTML first, then run this file,
// so the elements below already exist when we look for them.
//
// The idea from my lesson: JavaScript decides the STATE
// by adding or removing a class. CSS decides what that
// state looks like. So this file changes classes and
// text only - it never sets colours or styles directly.

// ----------------------------------------------------
// 1. Mobile menu
// On a phone, the Menu button opens and closes the
// list of links. toggle adds the class "open" if it is
// missing, and removes it if it is already there.
// ----------------------------------------------------
const menuButton = document.querySelector("#menu-button");
const navList = document.querySelector(".nav-list");

if (menuButton && navList) {
  // This class tells the CSS "JavaScript is running",
  // so on phones the menu can start closed. Without
  // JavaScript, the menu simply stays open and visible.
  document.body.classList.add("js");

  // One small function to close the menu, used by
  // every "close" event below. It removes the class
  // and tells screen readers the menu is closed.
  function closeMenu() {
    navList.classList.remove("open");
    menuButton.setAttribute("aria-expanded", false);
  }

  menuButton.addEventListener("click", function () {
    navList.classList.toggle("open");

    // Tell screen readers if the menu is open or closed.
    // contains() returns true or false, and setAttribute
    // writes it as aria-expanded="true" or "false".
    const isOpen = navList.classList.contains("open");
    menuButton.setAttribute("aria-expanded", isOpen);
  });

  // Close the menu when you tap a link in it, so the
  // menu does not stay open over the page (this matters
  // for the Journey link, which stays on this page).
  navList.addEventListener("click", function () {
    closeMenu();
  });

  // Close the menu when you tap anywhere outside it.
  // contains() asks: was the tap inside this element?
  document.addEventListener("click", function (event) {
    const tappedMenu = navList.contains(event.target);
    const tappedButton = menuButton.contains(event.target);

    if (!tappedMenu && !tappedButton) {
      closeMenu();
    }
  });

  // Close the menu with the Escape key, and put the
  // keyboard focus back on the Menu button.
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeMenu();
      menuButton.focus();
    }
  });

  // Close the menu when the page scrolls, so it does
  // not cover the content while you read.
  // { passive: true } tells the browser this listener
  // will not stop the scroll, so scrolling stays fast.
  window.addEventListener("scroll", closeMenu, { passive: true });
}

// ----------------------------------------------------
// 2. Dark / light mode
// The button adds or removes the class "dark" on body.
// All the dark colours are in style.css under body.dark.
// The button text says what you get if you click it.
// ----------------------------------------------------
const themeButton = document.querySelector("#theme-button");

if (themeButton) {
  // Start in dark mode if the phone or computer is
  // already set to dark. matchMedia asks the device
  // about its setting; matches is true or false.
  // The button can still change it afterwards.
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");

  // Remember the choice: localStorage saves it in
  // the browser, so other pages keep Dark or Light.
  const savedTheme = localStorage.getItem("theme");

  if (savedTheme === "dark" || (!savedTheme && systemDark.matches)) {
    document.body.classList.add("dark");
    themeButton.setAttribute("aria-label", "Light mode");
  }

  themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
      themeButton.setAttribute("aria-label", "Light mode");
      localStorage.setItem("theme", "dark");
    } else {
      themeButton.setAttribute("aria-label", "Dark mode");
      localStorage.setItem("theme", "light");
    }
  });
}

// ----------------------------------------------------
// 3. Project filter (Home page and Projects page)
// Each button has a data-filter value, for example
// data-filter="web". Each project card has a matching
// data-category. We show a card when the two are the
// same, or when the filter is "all". We hide it by
// adding the class "hidden" (display: none in CSS).
// ----------------------------------------------------
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");

if (filterButtons.length > 0 && projectCards.length > 0) {
  filterButtons.forEach(function (button) {
    button.addEventListener("click", function (event) {
      // event.target is the button that was clicked.
      const filter = event.target.getAttribute("data-filter");

      // Move the black "active" style to this button.
      filterButtons.forEach(function (otherButton) {
        otherButton.classList.remove("active");
      });
      event.target.classList.add("active");

      // Show or hide every project card.
      // === compares without converting types.
      projectCards.forEach(function (card) {
        const category = card.getAttribute("data-category");

        if (filter === "all" || filter === category) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });
}

// ----------------------------------------------------
// 4. Contact form (Contact page only)
// Normally a form sends itself and reloads the page.
// preventDefault stops that. This form has no server,
// so instead we prepare an email: we put the subject
// and message into a mailto link, show the
// "Open in email app" button, and the visitor taps it
// to send the email from their own email app.
// encodeURIComponent makes the text safe inside a
// link (spaces and symbols become % codes).
// We use textContent, not innerHTML, because the name
// comes from the user and must be treated as plain text.
// ----------------------------------------------------
const contactForm = document.querySelector("#contact-form");
const formMessage = document.querySelector("#form-message");
const formEmailLink = document.querySelector("#form-email-link");

if (contactForm && formMessage && formEmailLink) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.querySelector("#name").value;
    const email = document.querySelector("#email").value;
    const subject = document.querySelector("#subject").value;
    const message = document.querySelector("#message").value;

    // The email body: the message, then who sent it.
    // \n means a new line inside the text.
    const body =
      message + "\n\nFrom: " + name + " (" + email + ")";

    // Build the mailto link and put it on the button.
    formEmailLink.href =
      "mailto:haizin115@gmail.com" +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    // Show the button (remove the hidden attribute).
    formEmailLink.removeAttribute("hidden");

    // A template literal: back-ticks, and ${ } puts a
    // value inside the text.
    formMessage.textContent =
      `Thank you, ${name}. Your email is ready - ` +
      "tap the button below to open it in your email app.";
  });
}

// ----------------------------------------------------
// 5. Footer year
// Put the current year in the footer, so I do not have
// to edit the HTML every January.
// ----------------------------------------------------
const yearSpan = document.querySelector("#year");

if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Scroll reveal: sections fade up when visible.
const revealItems = document.querySelectorAll(".section, .project-card");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0, rootMargin: "0px 0px -40px 0px" });
  revealItems.forEach(function (item) { item.classList.add("reveal"); observer.observe(item); });
}

// Underline the menu link for the section on screen
(function () {
  const home = document.querySelector('.nav-list a[href="index.html"].active');
  const links = document.querySelectorAll('.nav-list a[href*="#"], .nav-list a[data-section]');
  if (!home || !links.length) return;
  function update() {
    let current = home;
    links.forEach(function (link) {
      const section = document.querySelector("#" + (link.dataset.section || link.getAttribute("href").split("#")[1]));
      if (section && section.getBoundingClientRect().top <= window.innerHeight * 0.4) current = link;
    });
    [home, ...links].forEach(function (link) { link.classList.toggle("active", link === current); });
  }
  window.addEventListener("scroll", update, { passive: true });
  update();
})();



// Only one demo video plays at a time
document.querySelectorAll(".demo-video").forEach(function (video) {
  video.addEventListener("play", function () {
    document.querySelectorAll(".demo-video").forEach(function (other) {
      if (other !== video) other.pause();
    });
  });
});

// Project cards pop in every time they appear on screen
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const popObserver = new IntersectionObserver(function (entries) {
    let order = 0;
    entries.forEach(function (entry) {
      const card = entry.target;
      if (!entry.isIntersecting) {
        // Off screen: get ready to play again
        clearTimeout(card.popStart);
        clearTimeout(card.popEnd);
        card.classList.remove("pop-in");
        card.classList.add("pop");
      } else if (entry.intersectionRatio >= 0.2 && card.classList.contains("pop") && !card.classList.contains("pop-in")) {
        const delay = order++ * 150;
        clearTimeout(card.popStart);
        card.popStart = setTimeout(function () {
          card.classList.add("pop-in");
          card.popEnd = setTimeout(function () { card.classList.remove("pop", "pop-in"); }, 800);
        }, delay);
      }
    });
  }, { threshold: [0, 0.2] });
  document.querySelectorAll(".project-card").forEach(function (card) {
    card.classList.add("pop");
    popObserver.observe(card);
  });
}
