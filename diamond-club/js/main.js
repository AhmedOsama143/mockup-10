/* ============================================================
   Diamond Club / Sabry Amin — main.js
   Light / Editorial Redesign
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {
  /* ---------- Navigation: scroll behaviour ---------- */
  const nav = document.querySelector(".nav");
  if (nav) {
    const isTransparent = nav.classList.contains("nav--transparent");
    const scrollThreshold = 60;

    const handleScroll = () => {
      if (window.scrollY > scrollThreshold) {
        nav.classList.add("nav--scrolled");
        if (isTransparent) nav.classList.remove("nav--transparent");
      } else {
        nav.classList.remove("nav--scrolled");
        if (isTransparent) nav.classList.add("nav--transparent");
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // initial state
  }

  /* ---------- Mobile nav toggle ---------- */
  const toggle = document.querySelector(".nav__toggle");
  const navLinks = document.querySelector(".nav__links");
  if (toggle && navLinks) {
    toggle.addEventListener("click", () => {
      toggle.classList.toggle("active");
      navLinks.classList.toggle("open");
      document.body.style.overflow = navLinks.classList.contains("open")
        ? "hidden"
        : "";
    });
    // Close on link click
    navLinks.querySelectorAll(".nav__link").forEach((link) => {
      link.addEventListener("click", () => {
        toggle.classList.remove("active");
        navLinks.classList.remove("open");
        document.body.style.overflow = "";
      });
    });
  }

  /* ---------- Scroll reveal ---------- */
  const reveals = document.querySelectorAll(".reveal");
  if (reveals.length) {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    reveals.forEach((el) => revealObserver.observe(el));
  }

  /* ---------- Back to top ---------- */
  const backToTop = document.querySelector(".back-to-top");
  if (backToTop) {
    window.addEventListener(
      "scroll",
      () => {
        backToTop.classList.toggle("visible", window.scrollY > 500);
      },
      { passive: true },
    );
    backToTop.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  /* ---------- Filter bar (Collections page) ---------- */
  const filterBtns = document.querySelectorAll(".filter-btn");
  const productCards = document.querySelectorAll(
    ".product-card[data-category]",
  );
  if (filterBtns.length && productCards.length) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("filter-btn--active"));
        btn.classList.add("filter-btn--active");
        const cat = btn.dataset.filter;
        productCards.forEach((card) => {
          if (cat === "all" || card.dataset.category === cat) {
            card.style.display = "";
            // re-trigger reveal
            requestAnimationFrame(() => card.classList.add("visible"));
          } else {
            card.style.display = "none";
          }
        });
      });
    });
  }

  /* ---------- Product gallery thumbs ---------- */
  const galleryMain = document.querySelector(".product-gallery__main img");
  const thumbs = document.querySelectorAll(".product-gallery__thumb");
  if (galleryMain && thumbs.length) {
    thumbs.forEach((thumb) => {
      thumb.addEventListener("click", () => {
        thumbs.forEach((t) =>
          t.classList.remove("product-gallery__thumb--active"),
        );
        thumb.classList.add("product-gallery__thumb--active");
        galleryMain.src = thumb.querySelector("img").src;
      });
    });
  }

  /* ---------- Accordion ---------- */
  const accordionHeaders = document.querySelectorAll(".accordion__header");
  accordionHeaders.forEach((header) => {
    header.addEventListener("click", () => {
      const item = header.parentElement;
      const wasActive = item.classList.contains("active");
      // Close all in same accordion
      item
        .closest(".accordion")
        .querySelectorAll(".accordion__item")
        .forEach((i) => i.classList.remove("active"));
      if (!wasActive) item.classList.add("active");
    });
  });

  /* ---------- Appointment form confirmation ---------- */
  const apptForm = document.querySelector("#appointment-form");
  const confirmation = document.querySelector(".confirmation-message");
  if (apptForm && confirmation) {
    apptForm.addEventListener("submit", (e) => {
      e.preventDefault();
      apptForm.style.display = "none";
      confirmation.classList.add("show");
    });
  }

  /* ---------- Contact form (prevent default) ---------- */
  const contactForm = document.querySelector("#contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Thank you for your message! We will get back to you soon.");
      contactForm.reset();
    });
  }

  /* ---------- Newsletter form ---------- */
  const nlForm = document.querySelector(".newsletter__form");
  if (nlForm) {
    nlForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = nlForm.querySelector(".newsletter__input");
      if (input && input.value.trim()) {
        alert("Thank you for subscribing!");
        input.value = "";
      }
    });
  }
});
