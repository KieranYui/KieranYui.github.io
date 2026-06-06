// ========================================
// Typewriter — cycles through word list
// ========================================
// Array of roles/titles displayed one at a time in the hero section
const words = [
  "Cybersecurity Student",         // 0
  "CTF Player",                     // 1
  "AI Automation Builder",          // 2
  "Minecraft Infrastructure Builder",// 3
  "Security Engineer in Progress",  // 4
  "Homelab Builder"                 // 5
];

let i = 0;        // Index of current word in the words array (loops back to 0)
let j = 0;        // Current character position within the active word (0 → length)
let deleting = false; // Whether the typewriter is currently deleting (true) or typing (false)

// Main typewriter function — runs recursively via setTimeout
function type() {
  const current = words[i];        // Get the currently active word from array
  const el = document.getElementById("typewriter"); // Target span element in HTML
  if (!el) return;                 // Guard: exit if element doesn't exist

  if (!deleting) {
    // TYPING MODE — add one character at a time
    el.textContent = current.substring(0, j++);
    if (j > current.length) {       // Word fully typed
      deleting = true;               // Switch to delete mode
      setTimeout(type, 1500);        // Pause 1.5s before erasing
      return;
    }
  } else {
    // DELETING MODE — remove one character at a time
    el.textContent = current.substring(0, j--);
    if (j === 0) {                  // Word fully erased
      deleting = false;              // Switch back to typing mode
      i = (i + 1) % words.length;   // Move to next word (loop back to 0 at end)
    }
  }
  // Schedule next frame: fast delete (40ms) vs slower type (90ms)
  setTimeout(type, deleting ? 40 : 90);
}

// Start the typewriter loop
type();

// ========================================
// Particles — animated dots + connection lines
// ========================================
const canvas = document.getElementById("particles"); // Canvas element for particle rendering
const ctx = canvas.getContext("2d");                 // 2D drawing context
const particles = [];                               // Array holding all particle objects

// Set canvas to fill the entire viewport
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();                          // Initial sizing
window.addEventListener("resize", resizeCanvas); // Re-size on window resize

const PARTICLE_COUNT = 100;  // Total number of particle dots on screen
const CONNECTION_DIST = 120; // Maximum distance (px) for drawing connection lines between particles

// Generate initial set of random particles with position, size, and velocity
for (let i = 0; i < PARTICLE_COUNT; i++) {
  particles.push({
    x: Math.random() * canvas.width,   // Random X position across canvas width
    y: Math.random() * canvas.height,  // Random Y position across canvas height
    r: Math.random() * 2 + 0.5,        // Random radius between 0.5 and 2.5 px
    vx: (Math.random() - 0.5) * 0.6,   // Velocity X: random between -0.3 and 0.3
    vy: (Math.random() - 0.5) * 0.6,   // Velocity Y: random between -0.3 and 0.3
  });
}

let particlesFrameId; // Stores requestAnimationFrame ID for pause/resume on tab visibility

// Main animation loop — draws connection lines + updates particle positions
function animateParticles() {
  // Clear entire canvas for the new frame
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Loop through every unique pair of particles
  for (let a = 0; a < particles.length; a++) {
    for (let b = a + 1; b < particles.length; b++) {
      // Calculate distance between two particles using Pythagorean theorem
      const dx = particles[a].x - particles[b].x;
      const dy = particles[a].y - particles[b].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      // Only draw line if particles are close enough
      if (dist < CONNECTION_DIST) {
        const alpha = 1 - dist / CONNECTION_DIST; // Fade opacity based on proximity
        ctx.strokeStyle = `rgba(0, 212, 255, ${alpha * 0.4})`; // Cyan line, max 40% opacity
        ctx.lineWidth = 0.6;              // Very thin line
        ctx.beginPath();
        ctx.moveTo(particles[a].x, particles[a].y);  // Start at particle A
        ctx.lineTo(particles[b].x, particles[b].y);  // Draw to particle B
        ctx.stroke();
      }
    }
  }

  // Update particle positions and redraw dots
  particles.forEach((p) => {
    p.x += p.vx;  // Apply horizontal velocity
    p.y += p.vy;  // Apply vertical velocity

    // Bounce off canvas edges (reverse velocity direction)
    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

    // Draw the particle as a filled circle
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); // Full circle (0 to 2π)
    ctx.fillStyle = "#00d4ff";  // Cyan colored dots
    ctx.fill();
  });

  // Schedule next animation frame (60fps)
  particlesFrameId = requestAnimationFrame(animateParticles);
}

// Pause particle animation when tab is hidden to save battery/CPU
document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    cancelAnimationFrame(particlesFrameId);  // Stop the animation loop
  } else {
    animateParticles();                       // Resume from current positions
  }
});

// Start the particle animation loop
animateParticles();

// ========================================
// Scroll reveal — fade-up on intersection
// ========================================
// Select all elements with the .fade-up class (hidden until scrolled into view)
const revealElements = document.querySelectorAll(".fade-up");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {           // Element just entered the viewport
        entry.target.classList.add("visible"); // Show it (opacity 1, translateY 0)
        revealObserver.unobserve(entry.target); // Stop observing once revealed
      }
    });
  },
  { threshold: 0.1 }  // Trigger when 10% of the element is visible
);

// Start observing all fade-up elements
revealElements.forEach((el) => {
  revealObserver.observe(el);
});

// Stagger delay — cards in the same container appear one after another
document.querySelectorAll(".glow-card.fade-up").forEach((card) => {
  const parent = card.parentElement;          // Find the container
  if (!parent) return;
  const siblings = parent.querySelectorAll(".glow-card.fade-up"); // All cards in container
  const index = Array.from(siblings).indexOf(card); // Position of this card (0, 1, 2...)
  card.style.transitionDelay = `${index * 100}ms`;  // Delay: 0ms, 100ms, 200ms...
});

// ========================================
// Hamburger — mobile menu toggle
// ========================================
const hamburger = document.getElementById("hamburger");   // Hamburger button
const mobileMenu = document.getElementById("mobileMenu"); // Mobile menu dropdown

// Toggle menu open/closed on hamburger click
hamburger.addEventListener("click", () => {
  mobileMenu.classList.toggle("open");
});

// Close mobile menu when any link inside it is clicked
document.querySelectorAll(".mobile-link").forEach((link) => {
  link.addEventListener("click", () => {
    mobileMenu.classList.remove("open");
  });
});

// ========================================
// Navbar active state — highlight the nav link of the visible section
// ========================================
const sections = document.querySelectorAll("section[id]"); // All sections with an ID
const navLinks = document.querySelectorAll(".nav-link");   // Desktop nav links

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {  // This section just became visible
        navLinks.forEach((link) => {
          // Toggle .text-accent class: enable if link matches the visible section's ID
          link.classList.toggle("text-accent", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  },
  { threshold: 0.3 } // Trigger when 30% of the section is visible
);

// Start observing all sections
sections.forEach((section) => navObserver.observe(section));

// ========================================
// Back to top button — smooth scroll to top
// ========================================
const backToTop = document.getElementById("backToTop");
backToTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" }); // Smooth scroll to top of page
});

// ========================================
// Scroll handler — auto-close mobile menu + show/hide back-to-top
// ========================================
window.addEventListener("scroll", () => {
  // Close mobile menu when user starts scrolling (better UX)
  if (mobileMenu.classList.contains("open")) {
    mobileMenu.classList.remove("open");
  }
  // Show back-to-top button when scrolled past 300px
  const show = window.scrollY > 300;
  backToTop.classList.toggle("opacity-0", !show);          // Hide when above threshold
  backToTop.classList.toggle("pointer-events-none", !show); // Disable click when hidden
  backToTop.classList.toggle("opacity-100", show);          // Fully visible when below
});
