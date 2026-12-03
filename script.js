/* ==========================================================================
   Joshua Ajiboye — Developer Portfolio Script
   Vanilla JavaScript (No external dependencies)
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initCurrentYear();
  initHeaderScrollState();
  initMobileNavigation();
  initActiveSectionHighlight();
  initScrollReveal();
  initProfilePhotoFallback();
  initResumeAvailabilityCheck();
  initCopyEmailButton();
});

/**
 * Automatically updates the footer copyright year.
 */
function initCurrentYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/**
 * Adds a subtle border/background elevation to the sticky header on scroll.
 */
function initHeaderScrollState() {
  const header = document.getElementById("site-header");
  if (!header) return;

  const updateHeader = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });
}

/**
 * Handles accessible mobile menu toggling, link click closing, and Escape key.
 */
function initMobileNavigation() {
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const nav = document.getElementById("primary-nav");
  if (!toggleBtn || !nav) return;

  const navLinks = nav.querySelectorAll("a[href^='#']");

  const closeMenu = () => {
    nav.classList.remove("is-open");
    toggleBtn.setAttribute("aria-expanded", "false");
    toggleBtn.setAttribute("aria-label", "Open navigation menu");
  };

  const openMenu = () => {
    nav.classList.add("is-open");
    toggleBtn.setAttribute("aria-expanded", "true");
    toggleBtn.setAttribute("aria-label", "Close navigation menu");
  };

  toggleBtn.addEventListener("click", () => {
    const isExpanded = toggleBtn.getAttribute("aria-expanded") === "true";
    if (isExpanded) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu();
    });
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      closeMenu();
      toggleBtn.focus();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768 && nav.classList.contains("is-open")) {
      closeMenu();
    }
  });
}

/**
 * Highlights the navigation link corresponding to the currently visible section.
 */
function initActiveSectionHighlight() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(
    ".primary-nav a[href^='#'], .btn-header-cta[href^='#']"
  );

  if (!sections.length || !navLinks.length || !("IntersectionObserver" in window)) {
    return;
  }

  const setActiveLink = (sectionId) => {
    navLinks.forEach((link) => {
      const target = link.getAttribute("href");
      link.classList.toggle("is-active", target === `#${sectionId}`);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
        }
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px",
      threshold: 0,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/**
 * Reveals sections subtly as they enter the viewport while respecting
 * prefers-reduced-motion and keeping content visible if JS fails.
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll(".reveal");
  if (!revealElements.length) return;

  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealElements.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  document.documentElement.classList.add("js-reveal-ready");

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.01,
      rootMargin: "0px",
    }
  );

  revealElements.forEach((el) => observer.observe(el));
}

/**
 * Displays a clearly documented placeholder state when assets/profile.jpg
 * is not yet present, avoiding broken image icons.
 */
function initProfilePhotoFallback() {
  const frame = document.getElementById("hero-photo-frame");
  const photo = document.getElementById("hero-photo");
  const placeholder = document.getElementById("photo-placeholder");

  if (!frame || !photo || !placeholder) return;

  const showPlaceholder = () => {
    frame.classList.add("is-missing");
    placeholder.setAttribute("aria-hidden", "false");
  };

  const showPhoto = () => {
    frame.classList.remove("is-missing");
    placeholder.setAttribute("aria-hidden", "true");
  };

  photo.addEventListener("error", showPlaceholder);
  photo.addEventListener("load", showPhoto);

  if (photo.complete && photo.naturalWidth === 0) {
    showPlaceholder();
  }
}

/**
 * Reveals the resume download button only if a real PDF file exists at
 * assets/resume.pdf. Keeps it hidden otherwise.
 */
async function initResumeAvailabilityCheck() {
  const resumeBtn = document.getElementById("resume-download-btn");
  if (!resumeBtn) return;

  // Avoid failing noisy requests when opened via local file:// protocol
  if (window.location.protocol === "file:") {
    return;
  }

  try {
    const response = await fetch("assets/resume.pdf", { method: "HEAD" });
    const contentType = response.headers.get("content-type") || "";

    if (response.ok && contentType.toLowerCase().includes("pdf")) {
      resumeBtn.hidden = false;
      resumeBtn.classList.remove("is-hidden");
    }
  } catch {
    // Keep the resume button hidden if the file is unavailable.
  }
}

/**
 * Copies Joshua's email address to the clipboard with accessible status text.
 */
function initCopyEmailButton() {
  const copyBtn = document.getElementById("copy-email-btn");
  const feedbackEl = document.getElementById("copy-feedback");
  if (!copyBtn || !feedbackEl) return;

  let resetTimer = null;

  copyBtn.addEventListener("click", async () => {
    const email = copyBtn.getAttribute("data-email");
    if (!email) return;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
      } else {
        const tempInput = document.createElement("input");
        tempInput.value = email;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand("copy");
        document.body.removeChild(tempInput);
      }

      feedbackEl.textContent = "Email address copied to clipboard.";
    } catch {
      feedbackEl.textContent = `Email: ${email}`;
    }

    if (resetTimer) {
      window.clearTimeout(resetTimer);
    }

    resetTimer = window.setTimeout(() => {
      feedbackEl.textContent = "";
    }, 3500);
  });
}
