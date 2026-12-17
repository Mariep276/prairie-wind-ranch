/* =========================================================
   PRAIRIE WIND RANCH
   COMPLETE WEBSITE JAVASCRIPT
   ========================================================= */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

  /* 1. MOBILE HAMBURGER MENU */

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  if (menuToggle && navLinks) {

    const menuIcon = menuToggle.querySelector("i");

    function closeMenu() {
      navLinks.classList.remove("active");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation menu");

      if (menuIcon) {
        menuIcon.classList.remove("fa-xmark");
        menuIcon.classList.add("fa-bars");
      }
    }

    function openMenu() {
      navLinks.classList.add("active");
      menuToggle.setAttribute("aria-expanded", "true");
      menuToggle.setAttribute("aria-label", "Close navigation menu");

      if (menuIcon) {
        menuIcon.classList.remove("fa-bars");
        menuIcon.classList.add("fa-xmark");
      }
    }

    menuToggle.addEventListener("click", () => {
      if (navLinks.classList.contains("active")) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (event) => {
      if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 900) {
        closeMenu();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (
        event.key === "Escape" &&
        navLinks.classList.contains("active")
      ) {
        closeMenu();
        menuToggle.focus();
      }
    });

  }


  /* 2. AUTOMATIC COPYRIGHT YEAR */

  const currentYear = document.getElementById("currentYear");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }


  /* 3. GALLERY LIGHTBOX */

  const galleryItems = Array.from(
    document.querySelectorAll(".gallery-item")
  );

  if (galleryItems.length > 0) {

    const lightbox = document.createElement("div");

    lightbox.className = "lightbox";
    lightbox.id = "galleryLightbox";

    lightbox.setAttribute("role", "dialog");
    lightbox.setAttribute("aria-modal", "true");
    lightbox.setAttribute(
      "aria-label",
      "Prairie Wind Ranch image gallery"
    );
    lightbox.setAttribute("aria-hidden", "true");

    lightbox.innerHTML = `
      <button
        class="lightbox-close"
        type="button"
        aria-label="Close image"
      >
        <i class="fa-solid fa-xmark" aria-hidden="true"></i>
      </button>

      <button
        class="lightbox-prev"
        type="button"
        aria-label="Previous image"
      >
        <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
      </button>

      <div class="lightbox-content">

        <img class="lightbox-image" src="" alt="">

        <div class="lightbox-caption">
          <h3 class="lightbox-title"></h3>
          <p class="lightbox-description"></p>
        </div>

      </div>

      <button
        class="lightbox-next"
        type="button"
        aria-label="Next image"
      >
        <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
      </button>
    `;

    document.body.appendChild(lightbox);

    const lightboxImage =
      lightbox.querySelector(".lightbox-image");

    const lightboxTitle =
      lightbox.querySelector(".lightbox-title");

    const lightboxDescription =
      lightbox.querySelector(".lightbox-description");

    const closeButton =
      lightbox.querySelector(".lightbox-close");

    const previousButton =
      lightbox.querySelector(".lightbox-prev");

    const nextButton =
      lightbox.querySelector(".lightbox-next");

    let currentIndex = 0;
    let previouslyFocusedElement = null;

    function getImageInformation(item) {

      const image = item.querySelector("img");

      const heading = item.querySelector(
        ".gallery-caption h3"
      );

      const paragraph = item.querySelector(
        ".gallery-caption p"
      );

      const title =
        item.dataset.title ||
        (heading ? heading.textContent.trim() : "") ||
        (image ? image.alt : "Prairie Wind Ranch");

      const description =
        item.dataset.description ||
        (paragraph ? paragraph.textContent.trim() : "");

      return {
        src: image ? image.currentSrc || image.src : "",
        alt: image ? image.alt : "",
        title,
        description
      };

    }

    function displayImage(index) {

      if (galleryItems.length === 0) {
        return;
      }

      currentIndex =
        (index + galleryItems.length) % galleryItems.length;

      const information = getImageInformation(
        galleryItems[currentIndex]
      );

      lightboxImage.src = information.src;
      lightboxImage.alt = information.alt || information.title;
      lightboxTitle.textContent = information.title;
      lightboxDescription.textContent = information.description;

    }

    function openLightbox(index) {

      previouslyFocusedElement = document.activeElement;

      displayImage(index);

      lightbox.classList.add("active");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.classList.add("lightbox-open");

      closeButton.focus();

    }

    function closeLightbox() {

      lightbox.classList.remove("active");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.classList.remove("lightbox-open");

      lightboxImage.removeAttribute("src");

      if (
        previouslyFocusedElement &&
        typeof previouslyFocusedElement.focus === "function"
      ) {
        previouslyFocusedElement.focus();
      }

    }

    function previousImage() {
      displayImage(currentIndex - 1);
    }

    function nextImage() {
      displayImage(currentIndex + 1);
    }

    galleryItems.forEach((item, index) => {

      if (
        item.tagName !== "BUTTON" &&
        item.tagName !== "A"
      ) {
        item.setAttribute("role", "button");
        item.setAttribute("tabindex", "0");
      }

      item.setAttribute(
        "aria-label",
        `Open gallery image ${index + 1}`
      );

      item.addEventListener("click", () => {
        openLightbox(index);
      });

      item.addEventListener("keydown", (event) => {

        if (
          event.key === "Enter" ||
          event.key === " "
        ) {
          event.preventDefault();
          openLightbox(index);
        }

      });

    });

    closeButton.addEventListener("click", closeLightbox);
    previousButton.addEventListener("click", previousImage);
    nextButton.addEventListener("click", nextImage);

    lightbox.addEventListener("click", (event) => {
      if (event.target === lightbox) {
        closeLightbox();
      }
    });

    document.addEventListener("keydown", (event) => {

      if (!lightbox.classList.contains("active")) {
        return;
      }

      if (event.key === "Escape") {
        closeLightbox();
      }

      if (event.key === "ArrowLeft") {
        previousImage();
      }

      if (event.key === "ArrowRight") {
        nextImage();
      }

      if (event.key === "Tab") {

        const focusableElements = [
          closeButton,
          previousButton,
          nextButton
        ];

        const firstElement = focusableElements[0];

        const lastElement =
          focusableElements[focusableElements.length - 1];

        if (
          event.shiftKey &&
          document.activeElement === firstElement
        ) {
          event.preventDefault();
          lastElement.focus();
        }

        if (
          !event.shiftKey &&
          document.activeElement === lastElement
        ) {
          event.preventDefault();
          firstElement.focus();
        }

      }

    });


    /* MOBILE SWIPE SUPPORT */

    let touchStartX = 0;
    let touchEndX = 0;

    lightbox.addEventListener(
      "touchstart",
      (event) => {

        if (event.changedTouches.length > 0) {
          touchStartX = event.changedTouches[0].screenX;
        }

      },
      { passive: true }
    );

    lightbox.addEventListener(
      "touchend",
      (event) => {

        if (event.changedTouches.length === 0) {
          return;
        }

        touchEndX = event.changedTouches[0].screenX;

        const swipeDistance = touchEndX - touchStartX;

        if (Math.abs(swipeDistance) > 60) {

          if (swipeDistance < 0) {
            nextImage();
          } else {
            previousImage();
          }

        }

      },
      { passive: true }
    );

  }


  /* 4. CONTACT FORM

     Form delivery is handled by Formspree.
     Required fields and email validation are
     handled by the browser.
  */


  /* 5. SMOOTH INTERNAL ANCHOR LINKS */

  document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", (event) => {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") {
        return;
      }

      const targetElement =
        document.querySelector(targetId);

      if (!targetElement) {
        return;
      }

      event.preventDefault();

      targetElement.scrollIntoView({
        behavior: window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches ? "auto" : "smooth",
        block: "start"
      });

    });

  });


  /* 6. IMAGE LOADING SUPPORT */

  document.querySelectorAll("img").forEach((image) => {

    image.addEventListener("error", () => {

      console.warn(
        "Prairie Wind Ranch: Image could not be loaded:",
        image.getAttribute("src")
      );

    });

  });


  /* 7. WEBSITE INITIALIZATION COMPLETE */

  console.log(
    "Prairie Wind Ranch website initialized successfully."
  );

});
