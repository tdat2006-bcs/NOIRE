
/* ==========================================
   NOIRÉ COFFEE
   Main JavaScript
========================================== */

document.addEventListener("DOMContentLoaded", () => {

  // ========================================
  // 1. MOBILE NAVIGATION
  // ========================================

  const navToggle = document.getElementById("navToggle");
  const navList = document.getElementById("navList");

  if (navToggle && navList) {

    navToggle.addEventListener("click", () => {

      const isOpen = navList.classList.toggle("active");

      navToggle.classList.toggle("active", isOpen);

      navToggle.setAttribute("aria-expanded", isOpen);

    });

    // Đóng menu khi nhấn vào một đường dẫn

    navList.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        navList.classList.remove("active");
        navToggle.classList.remove("active");

        navToggle.setAttribute("aria-expanded", "false");

      });

    });

    // Đóng menu khi click bên ngoài

    document.addEventListener("click", event => {

      const clickedInside =
        navToggle.contains(event.target) ||
        navList.contains(event.target);

      if (!clickedInside) {

        navList.classList.remove("active");
        navToggle.classList.remove("active");

        navToggle.setAttribute("aria-expanded", "false");

      }

    });

  }


  // ========================================
  // 2. ACTIVE NAVIGATION
  // ========================================

  const currentPage = window.location.pathname
    .split("/")
    .pop() || "index.html";

  document.querySelectorAll(".nav__link").forEach(link => {

    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {

      link.classList.add("active");

    } else {

      link.classList.remove("active");

    }

  });


  // ========================================
  // 3. HEADER SCROLL EFFECT
  // ========================================

  const header = document.querySelector(".header");

  if (header) {

    const handleHeaderScroll = () => {

      if (window.scrollY > 50) {

        header.classList.add("scrolled");

      } else {

        header.classList.remove("scrolled");

      }

    };

    window.addEventListener("scroll", handleHeaderScroll, {
      passive: true
    });

    handleHeaderScroll();

  }


  // ========================================
  // 4. REVEAL ANIMATION
  // ========================================

  const revealElements = document.querySelectorAll(
    ".menu__card, .product__card, " +
    ".value__card, .gallery__item, " +
    ".about-story__image, .about-story__content, " +
    ".contact__info, .contact__form-wrapper"
  );

  const prefersReducedMotion =
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !prefersReducedMotion) {

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {

        entries.forEach(entry => {

          if (entry.isIntersecting) {

            entry.target.classList.add("revealed");

            observer.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12
      }
    );

    revealElements.forEach(element => {

      element.classList.add("reveal");

      revealObserver.observe(element);

    });

  }


  // ========================================
  // 5. GALLERY LIGHTBOX
  // ========================================

  const galleryItems = document.querySelectorAll(".gallery__item");

  if (galleryItems.length > 0) {

    const lightbox = document.createElement("div");

    lightbox.className = "lightbox";

    lightbox.innerHTML = `
      <button class="lightbox__close" aria-label="Close">×</button>
      <button class="lightbox__prev" aria-label="Previous image">‹</button>
      <img class="lightbox__image" src="" alt="">
      <button class="lightbox__next" aria-label="Next image">›</button>
      <p class="lightbox__caption"></p>
    `;

    document.body.appendChild(lightbox);

    const lightboxImage = lightbox.querySelector(".lightbox__image");
    const lightboxCaption = lightbox.querySelector(".lightbox__caption");
    const closeButton = lightbox.querySelector(".lightbox__close");
    const prevButton = lightbox.querySelector(".lightbox__prev");
    const nextButton = lightbox.querySelector(".lightbox__next");

    const images = Array.from(galleryItems).map(item => ({
      src: item.querySelector("img").src,
      alt: item.querySelector("img").alt,
      caption: item.querySelector("figcaption")?.textContent || ""
    }));

    let currentImage = 0;

    const showImage = index => {

      currentImage = (index + images.length) % images.length;

      lightboxImage.src = images[currentImage].src;
      lightboxImage.alt = images[currentImage].alt;

      lightboxCaption.textContent =
        images[currentImage].caption;

    };

    const openLightbox = index => {

      showImage(index);

      lightbox.classList.add("active");

      document.body.style.overflow = "hidden";

      closeButton.focus();

    };

    const closeLightbox = () => {

      lightbox.classList.remove("active");

      document.body.style.overflow = "";

    };

    galleryItems.forEach((item, index) => {

      item.style.cursor = "zoom-in";

      item.addEventListener("click", () => {

        openLightbox(index);

      });

    });

    closeButton.addEventListener("click", closeLightbox);

    nextButton.addEventListener("click", () => {

      showImage(currentImage + 1);

    });

    prevButton.addEventListener("click", () => {

      showImage(currentImage - 1);

    });

    lightbox.addEventListener("click", event => {

      if (event.target === lightbox) {

        closeLightbox();

      }

    });

    document.addEventListener("keydown", event => {

      if (!lightbox.classList.contains("active")) return;

      if (event.key === "Escape") {

        closeLightbox();

      }

      if (event.key === "ArrowRight") {

        showImage(currentImage + 1);

      }

      if (event.key === "ArrowLeft") {

        showImage(currentImage - 1);

      }

    });

  }


  // ========================================
  // 6. CONTACT FORM
  // ========================================

  const contactForm = document.getElementById("contactForm");

  if (contactForm) {

    const dateInput = document.getElementById("date");

    // Không cho chọn ngày trong quá khứ

    if (dateInput) {

      const today = new Date();

      const year = today.getFullYear();

      const month = String(today.getMonth() + 1).padStart(2, "0");

      const day = String(today.getDate()).padStart(2, "0");

      dateInput.min = `${year}-${month}-${day}`;

    }

    contactForm.addEventListener("submit", event => {

      event.preventDefault();

      if (!contactForm.checkValidity()) {

        contactForm.reportValidity();

        return;

      }

      const formData = new FormData(contactForm);

      const data = Object.fromEntries(formData.entries());

      console.log("Reservation information:", data);

      alert(
        "Thank you, " + data.name +
        "! Your message has been received on this demo."
      );

      contactForm.reset();

    });

  }


  // ========================================
  // 7. SMOOTH SCROLL
  // ========================================

  document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

      const targetId = link.getAttribute("href");

      if (targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {

        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

      }

    });

  });


  // ========================================
  // 8. FOOTER CURRENT YEAR
  // ========================================

  const footerYear = document.querySelector(".footer__year");

  if (footerYear) {

    footerYear.textContent = new Date().getFullYear();

  }


  // ========================================
  // 9. IMAGE ERROR HANDLING
  // ========================================

  document.querySelectorAll("img").forEach(img => {

    img.addEventListener("error", () => {

      img.classList.add("image-error");

    });

  });


  // ========================================
  // 10. CONSOLE INFORMATION
  // ========================================

  console.log(
    "%c NOIRÉ COFFEE ",
    "background: #c49a6c; color: #171310; " +
    "font-size: 18px; font-weight: bold; padding: 8px;"
  );

  console.log("NOIRÉ website initialized successfully.");

});
document.addEventListener("DOMContentLoaded", () => {
    const authNav = document.getElementById("authNav");

    if (!authNav || typeof getCurrentUser !== "function") return;

    const user = getCurrentUser();

    if (user) {
        authNav.innerHTML = `
            <span>Welcome, ${user.name}</span>
            <a href="${user.role === "admin" ? "admin.html" : "user.html"}">
                MY ACCOUNT
            </a>
            <button onclick="logout()">LOGOUT</button>
        `;
    }
});
