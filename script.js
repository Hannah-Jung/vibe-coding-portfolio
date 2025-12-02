// Navigation toggle functionality
const navToggle = document.getElementById("nav-toggle");
const siteNav = document.getElementById("site-nav");
const navOverlay = document.getElementById("nav-overlay");
const body = document.body;

if (navToggle && siteNav) {
  const siteHeader = document.querySelector(".site-header");

  navToggle.addEventListener("click", () => {
    navToggle.classList.toggle("open");
    siteNav.classList.toggle("open");
    navOverlay.classList.toggle("active");
    body.classList.toggle("locked");
    if (siteHeader) {
      siteHeader.classList.toggle("menu-open");
      // 메뉴 패널 높이와 너비에 맞춰 흰 배경 조정
      if (siteNav.classList.contains("open")) {
        setTimeout(() => {
          const menuHeight = siteNav.scrollHeight;
          const menuWidth = siteNav.offsetWidth;
          document.documentElement.style.setProperty(
            "--menu-height",
            `${menuHeight}px`
          );
          document.documentElement.style.setProperty(
            "--menu-width",
            `${menuWidth}px`
          );
        }, 10);
      } else {
        document.documentElement.style.removeProperty("--menu-height");
        document.documentElement.style.removeProperty("--menu-width");
      }
    }
  });

  navOverlay.addEventListener("click", () => {
    navToggle.classList.remove("open");
    siteNav.classList.remove("open");
    navOverlay.classList.remove("active");
    body.classList.remove("locked");
    if (siteHeader) {
      siteHeader.classList.remove("menu-open");
    }
  });

  // X 버튼 클릭 시 메뉴 닫기 (::after 요소 클릭 감지)
  siteNav.addEventListener("click", (e) => {
    // X 버튼 영역 클릭 감지 (오른쪽 상단)
    const rect = siteNav.getBoundingClientRect();
    const clickX = e.clientX;
    const clickY = e.clientY;
    const xButtonArea = {
      left: rect.right - 50,
      right: rect.right - 10,
      top: rect.top + 10,
      bottom: rect.top + 50,
    };

    if (
      clickX >= xButtonArea.left &&
      clickX <= xButtonArea.right &&
      clickY >= xButtonArea.top &&
      clickY <= xButtonArea.bottom
    ) {
      navToggle.classList.remove("open");
      siteNav.classList.remove("open");
      navOverlay.classList.remove("active");
      body.classList.remove("locked");
      if (siteHeader) {
        siteHeader.classList.remove("menu-open");
        document.documentElement.style.removeProperty("--menu-height");
        document.documentElement.style.removeProperty("--menu-width");
      }
    }

    // 메뉴 항목 클릭 시 메뉴 닫기
    if (
      e.target.tagName === "A" &&
      e.target.getAttribute("href")?.startsWith("#")
    ) {
      navToggle.classList.remove("open");
      siteNav.classList.remove("open");
      navOverlay.classList.remove("active");
      body.classList.remove("locked");
      if (siteHeader) {
        siteHeader.classList.remove("menu-open");
        document.documentElement.style.removeProperty("--menu-height");
        document.documentElement.style.removeProperty("--menu-width");
      }
    }
  });
}

// Scroll to top button functionality
const toTopButton = document.querySelector(".to-top");

if (toTopButton) {
  // Show/hide button based on scroll position
  window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
      toTopButton.classList.add("visible");
    } else {
      toTopButton.classList.remove("visible");
    }
  });

  // Smooth scroll to top on click
  toTopButton.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// Header scroll effect
const siteHeader = document.querySelector(".site-header");
if (siteHeader) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      siteHeader.classList.add("scrolled");
    } else {
      siteHeader.classList.remove("scrolled");
    }
  });
}

// Smooth scroll with header offset for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    // #만 있거나 #top인 경우는 제외 (to-top 버튼은 별도 처리)
    if (href === "#" || href === "#top") {
      return;
    }

    const targetId = href.substring(1);
    const targetElement = document.getElementById(targetId);

    if (targetElement) {
      e.preventDefault();

      // Header 높이 계산
      const headerHeight = siteHeader ? siteHeader.offsetHeight : 80;

      // Target 요소의 위치 계산
      const targetPosition =
        targetElement.getBoundingClientRect().top + window.pageYOffset;

      // Header 높이만큼 offset 적용하여 스크롤
      window.scrollTo({
        top: targetPosition - headerHeight,
        behavior: "smooth",
      });
    }
  });
});

// Contact form submission
const contactForm = document.getElementById("contact-form");
if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Browser validation 확인
    if (contactForm.checkValidity()) {
      // Bootstrap modal 표시
      const modal = new bootstrap.Modal(
        document.getElementById("contactModal")
      );
      modal.show();

      // Form 리셋
      contactForm.reset();
    } else {
      // Browser validation이 실패하면 기본 validation 메시지 표시
      contactForm.reportValidity();
    }
  });
}

// Newsletter form submission
const newsletterForm = document.getElementById("newsletter-form");
if (newsletterForm) {
  newsletterForm.addEventListener("submit", (e) => {
    e.preventDefault();

    // Browser validation 확인
    if (newsletterForm.checkValidity()) {
      // Bootstrap modal 표시
      const modal = new bootstrap.Modal(
        document.getElementById("newsletterModal")
      );
      modal.show();

      // Form 리셋
      newsletterForm.reset();
    } else {
      // Browser validation이 실패하면 기본 validation 메시지 표시
      newsletterForm.reportValidity();
    }
  });
}

// Purchase Now buttons
const purchaseButtons = document.querySelectorAll(".pricing-grid .btn.primary");
if (purchaseButtons.length > 0) {
  purchaseButtons.forEach((button) => {
    button.addEventListener("click", () => {
      // Bootstrap modal 표시
      const modal = new bootstrap.Modal(
        document.getElementById("purchaseModal")
      );
      modal.show();
    });
  });
}

// Typing animation for quote
const typingQuote = document.getElementById("typing-quote");
if (typingQuote) {
  const text = typingQuote.getAttribute("data-text");
  let index = 0;
  const typingSpeed = 25; // milliseconds per character

  function typeText() {
    if (index < text.length) {
      typingQuote.textContent = text.substring(0, index + 1);
      index++;
      setTimeout(typeText, typingSpeed);
    }
  }

  // Start typing animation when element is visible
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && index === 0) {
        typeText();
        observer.unobserve(entry.target);
      }
    });
  });

  observer.observe(typingQuote);
}
