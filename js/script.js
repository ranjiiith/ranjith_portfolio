/* =========================================================
   Ranjith Natarajan - Portfolio script
   ========================================================= */

/* ---------------------------------------------------------
   YOUR DETAILS
   Fill these in. Anything left empty ("") is hidden on the
   website, so no fake link or contact detail is ever shown.
   --------------------------------------------------------- */
const CONFIG = {
  github: "https://github.com/ranjiiith",   // example: "https://github.com/your-username"
  linkedin: "https://www.linkedin.com/in/ranjiiith-n", // example: "https://www.linkedin.com/in/your-name"
  email: "suryanatarajan2006@gmail.com",    // example: "you@example.com"
  phone: "+91 9629107741",     // example: "+91 98765 43210"
  resume: "assets/Ranjith_resume.pdf"     // example: "assets/resume.pdf" (put the PDF in the assets folder)
};

/* Words shown by the typing animation in the hero section */
const TYPING_WORDS = ["Python Developer", "Full Stack Developer", "Web Developer"];

/* True when the visitor has asked their device to reduce animations */
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------------------------------------------------------
   1. Apply the details from CONFIG to the page
   --------------------------------------------------------- */
function applyConfig() {
  const hrefs = {
    github: CONFIG.github,
    linkedin: CONFIG.linkedin,
    email: CONFIG.email ? "mailto:" + CONFIG.email : "",
    phone: CONFIG.phone ? "tel:" + CONFIG.phone.replace(/[^\d+]/g, "") : "",
    resume: CONFIG.resume
  };

  // Links: set the address, or hide the element when it is empty
  document.querySelectorAll("[data-link]").forEach(function (el) {
    const href = hrefs[el.dataset.link];
    if (href) {
      el.setAttribute("href", href);
    } else {
      el.hidden = true;
    }
  });

  // Visible text such as the email address or the GitHub username
  document.querySelectorAll("[data-text]").forEach(function (el) {
    const value = CONFIG[el.dataset.text] || "";
    // Show "github.com/name" instead of the full "https://..." address
    el.textContent = value.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
  });

  // Project buttons: hidden until a link is added in index.html
  document.querySelectorAll(".project-card").forEach(function (card) {
    card.querySelectorAll("[data-project-link]").forEach(function (btn) {
      const href = card.dataset[btn.dataset.projectLink];
      if (href) {
        btn.setAttribute("href", href);
      } else {
        btn.hidden = true;
      }
    });
  });

  document.getElementById("year").textContent = new Date().getFullYear();
}

/* ---------------------------------------------------------
   2. Profile photo: show initials if the photo file is missing
   --------------------------------------------------------- */
function setupPhoto() {
  const photo = document.getElementById("profilePhoto");
  const fallback = document.getElementById("photoFallback");

  function showFallback() {
    photo.style.display = "none";
    fallback.style.display = "grid";
  }

  photo.addEventListener("error", showFallback);
  // The image may already have failed before this script ran
  if (photo.complete && photo.naturalWidth === 0) showFallback();
}

/* ---------------------------------------------------------
   3. Dark and light mode
   --------------------------------------------------------- */
function setupTheme() {
  const toggle = document.getElementById("themeToggle");
  const icon = toggle.querySelector("i");

  function setTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
    localStorage.setItem("theme", theme);
  }

  setTheme(localStorage.getItem("theme") || "dark");

  toggle.addEventListener("click", function () {
    const current = document.documentElement.getAttribute("data-theme");
    setTheme(current === "dark" ? "light" : "dark");
  });
}

/* ---------------------------------------------------------
   4. Navigation: mobile menu, sticky style, active link
   --------------------------------------------------------- */
function setupNavigation() {
  const navbar = document.getElementById("navbar");
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");
  const links = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll("main section[id]");
  const backToTop = document.getElementById("backToTop");

  function closeMenu() {
    navLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.querySelector("i").className = "fa-solid fa-bars";
  }

  menuBtn.addEventListener("click", function () {
    const open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.querySelector("i").className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
  });

  links.forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });

  function onScroll() {
    const y = window.scrollY;

    // Solid navbar after scrolling, and show the back-to-top button
    navbar.classList.toggle("scrolled", y > 20);
    backToTop.classList.toggle("show", y > 500);

    // Highlight the link of the section currently on screen
    let currentId = sections[0].id;
    sections.forEach(function (section) {
      if (y >= section.offsetTop - 160) currentId = section.id;
    });
    // At the very bottom, the last section is the current one
    if (window.innerHeight + y >= document.body.scrollHeight - 4) {
      currentId = sections[sections.length - 1].id;
    }
    links.forEach(function (link) {
      link.classList.toggle("active", link.getAttribute("href") === "#" + currentId);
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  backToTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

/* ---------------------------------------------------------
   5. Typing animation
   --------------------------------------------------------- */
function setupTyping() {
  const el = document.getElementById("typing");

  // Without animation, just show the first role
  if (reduceMotion) {
    el.textContent = TYPING_WORDS[0];
    return;
  }

  let wordIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tick() {
    const word = TYPING_WORDS[wordIndex];
    charIndex += deleting ? -1 : 1;
    el.textContent = word.slice(0, charIndex);

    let delay = deleting ? 45 : 95;

    if (!deleting && charIndex === word.length) {
      deleting = true;
      delay = 1600; // pause on the full word
    } else if (deleting && charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % TYPING_WORDS.length;
      delay = 350;
    }
    setTimeout(tick, delay);
  }
  tick();
}

/* ---------------------------------------------------------
   6. Scroll reveal animations
   --------------------------------------------------------- */
function setupReveal() {
  const items = document.querySelectorAll(".reveal");

  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach(function (item) { item.classList.add("visible"); });
    return;
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  items.forEach(function (item, i) {
    // Small stagger so cards in a row appear one after another
    item.style.transitionDelay = (i % 4) * 80 + "ms";
    observer.observe(item);
  });
}

/* ---------------------------------------------------------
   7. 3D tilt on cards and custom cursor (desktop with a mouse)
   --------------------------------------------------------- */
function setupPointerEffects() {
  const hasMouse = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!hasMouse || reduceMotion) return;

  // 3D tilt
  document.querySelectorAll(".tilt").forEach(function (card) {
    card.addEventListener("mousemove", function (e) {
      const box = card.getBoundingClientRect();
      const x = (e.clientX - box.left) / box.width - 0.5;
      const y = (e.clientY - box.top) / box.height - 0.5;
      card.style.transitionDelay = "0ms";
      card.style.transform =
        "perspective(900px) rotateX(" + (-y * 8) + "deg) rotateY(" + (x * 8) + "deg) translateY(-6px)";
      // Position of the glow that follows the mouse inside the card
      card.style.setProperty("--mx", (x + 0.5) * 100 + "%");
      card.style.setProperty("--my", (y + 0.5) * 100 + "%");
    });
    card.addEventListener("mouseleave", function () {
      card.style.transform = "";
    });
  });

  // Custom cursor
  const dot = document.querySelector(".cursor-dot");
  const ring = document.querySelector(".cursor-ring");
  let mouseX = 0, mouseY = 0, ringX = 0, ringY = 0;
  let started = false;

  window.addEventListener("mousemove", function (e) {
    mouseX = e.clientX;
    mouseY = e.clientY;
    // Show the custom cursor only once the mouse has moved
    if (!started) {
      started = true;
      ringX = mouseX;
      ringY = mouseY;
      document.body.classList.add("has-cursor");
    }
    dot.style.transform = "translate(" + mouseX + "px," + mouseY + "px)";
  });

  // The ring follows the dot with a small delay
  function followRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.transform = "translate(" + ringX + "px," + ringY + "px)";
    requestAnimationFrame(followRing);
  }
  followRing();

  // Grow the ring over anything clickable
  document.querySelectorAll("a, button, input, textarea, .tilt").forEach(function (el) {
    el.addEventListener("mouseenter", function () { ring.classList.add("grow"); });
    el.addEventListener("mouseleave", function () { ring.classList.remove("grow"); });
  });
}

/* ---------------------------------------------------------
   8. Floating background particles
   --------------------------------------------------------- */
function setupParticles() {
  if (reduceMotion) return;

  const canvas = document.getElementById("particles");
  const ctx = canvas.getContext("2d");
  const colors = ["#4f8cff", "#a855f7", "#22d3ee"];
  let particles = [];

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    // Fewer particles on small screens keeps the page fast
    const count = Math.min(70, Math.floor(window.innerWidth / 22));
    particles = [];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.6,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: -(Math.random() * 0.4 + 0.1),
        color: colors[i % colors.length]
      });
    }
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(function (p) {
      p.x += p.speedX;
      p.y += p.speedY;
      // When a particle leaves the top, bring it back at the bottom
      if (p.y < -10) { p.y = canvas.height + 10; p.x = Math.random() * canvas.width; }
      if (p.x < -10) p.x = canvas.width + 10;
      if (p.x > canvas.width + 10) p.x = -10;

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 8;
      ctx.fill();
    });
    // Stop drawing while the tab is in the background
    if (!document.hidden) requestAnimationFrame(draw);
  }

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) requestAnimationFrame(draw);
  });
  window.addEventListener("resize", resize);

  resize();
  draw();
}

/* ---------------------------------------------------------
   9. Contact form
   A plain HTML website has no server, so the form opens the
   visitor's email app with the message already written.
   --------------------------------------------------------- */
function setupContactForm() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  const button = form.querySelector(".submit-btn");

  function showStatus(text, isError) {
    status.textContent = text;
    status.classList.toggle("error", Boolean(isError));
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      showStatus("Please fill in your name, email and message.", true);
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showStatus("Please enter a valid email address.", true);
      return;
    }
    if (!CONFIG.email) {
      showStatus("The contact email is not set up yet. Add it to CONFIG in js/script.js.", true);
      return;
    }

    // Button animation, then open the email app
    button.classList.add("sending");
    const subject = encodeURIComponent("Portfolio message from " + name);
    const body = encodeURIComponent(message + "\n\nFrom: " + name + "\nEmail: " + email);

    setTimeout(function () {
      window.location.href = "mailto:" + CONFIG.email + "?subject=" + subject + "&body=" + body;
      button.classList.remove("sending");
      showStatus("Your email app is opening with the message ready to send.", false);
      form.reset();
    }, 700);
  });
}

/* ---------------------------------------------------------
   Start everything
   --------------------------------------------------------- */
applyConfig();
setupPhoto();
setupTheme();
setupNavigation();
setupTyping();
setupReveal();
setupPointerEffects();
setupParticles();
setupContactForm();
