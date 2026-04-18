const pages = document.querySelectorAll(".page");
const nextButtons = document.querySelectorAll("[data-next]");
const prevButtons = document.querySelectorAll("[data-prev]");
const heartsBg = document.getElementById("heartsBg");

let currentPageId = "page1";
let typingTimeouts = [];
let activeTypingTimeouts = [];

function isMobile() {
  return window.innerWidth <= 600;
}

/* =========================
   LIMPEZA
========================= */
function clearTypingEffects() {
  typingTimeouts.forEach((timeoutId) => clearTimeout(timeoutId));
  activeTypingTimeouts.forEach((timeoutId) => clearTimeout(timeoutId));
  typingTimeouts = [];
  activeTypingTimeouts = [];
}

function resetPageAnimations(page) {
  const targets = page.querySelectorAll(".type-target");
  const photos = page.querySelectorAll(".reveal-photo");
  const clubs = page.querySelectorAll(".reveal-club");

  targets.forEach((target) => {
    target.textContent = "";
    target.classList.remove("typing", "done");
  });

  photos.forEach((photo) => {
    photo.classList.remove("show");
  });

  clubs.forEach((item) => {
    item.classList.remove("show");
    item.style.transform = "";
    item.style.opacity = "";
  });
}

/* =========================
   TEXTO LETRA POR LETRA
========================= */
function typeText(element, text, speed) {
  let i = 0;
  element.textContent = "";
  element.classList.add("typing");

  function write() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      const timeoutId = setTimeout(write, speed);
      activeTypingTimeouts.push(timeoutId);
    } else {
      element.classList.remove("typing");
      element.classList.add("done");
    }
  }

  write();
}

function animateTypeTargets(page) {
  const targets = page.querySelectorAll(".type-target");
  let delay = 0;
  const speed = isMobile() ? 8 : 14;

  targets.forEach((target) => {
    const fullText = target.getAttribute("data-text") || "";

    target.textContent = "";
    target.classList.remove("done", "typing");

    const timeoutId = setTimeout(() => {
      typeText(target, fullText, speed);
    }, delay);

    typingTimeouts.push(timeoutId);
    delay += Math.max(isMobile() ? 380 : 700, fullText.length * (isMobile() ? 9 : 16));
  });
}

/* =========================
   FOTOS ENTRANDO
========================= */
function animatePhotos(page) {
  const photos = page.querySelectorAll(".reveal-photo");

  photos.forEach((photo, index) => {
    photo.classList.remove("show");

    const timeoutId = setTimeout(() => {
      photo.classList.add("show");
    }, 150 + index * (isMobile() ? 120 : 180));

    typingTimeouts.push(timeoutId);
  });
}

/* =========================
   PÁGINA 3 ESPECIAL
========================= */
function animateRivalryPage(page) {
  const palBox = page.querySelector(".pal-box");
  const corBox = page.querySelector(".cor-box");
  const vsBadge = page.querySelector(".vs-badge");

  if (!palBox || !corBox || !vsBadge) return;

  palBox.style.opacity = "0";
  corBox.style.opacity = "0";
  vsBadge.style.opacity = "0";

  palBox.style.transform = isMobile()
    ? "translateY(16px) scale(0.9)"
    : "translateY(25px) scale(0.8)";

  corBox.style.transform = "translateY(16px) scale(0.92)";
  vsBadge.style.transform = "scale(0.6)";

  const t1 = setTimeout(() => {
    palBox.style.transition = "transform 0.7s ease, opacity 0.7s ease";
    palBox.style.opacity = "1";
    palBox.classList.add("show");
  }, 180);

  const t2 = setTimeout(() => {
    vsBadge.style.transition = "transform 0.45s ease, opacity 0.45s ease";
    vsBadge.style.opacity = "1";
    vsBadge.classList.add("show");
  }, 420);

  const t3 = setTimeout(() => {
    corBox.style.transition = "transform 0.7s ease, opacity 0.7s ease";
    corBox.style.opacity = "1";
    corBox.classList.add("show");
  }, 700);

  const t4 = setTimeout(() => {
    corBox.animate(
      [
        { transform: "translateX(0) scale(1)" },
        { transform: "translateX(-5px) scale(0.99)" },
        { transform: "translateX(5px) scale(0.99)" },
        { transform: "translateX(-3px) scale(1)" },
        { transform: "translateX(3px) scale(1)" },
        { transform: "translateX(0) scale(1)" }
      ],
      {
        duration: 650,
        iterations: 1,
        easing: "ease"
      }
    );
  }, 1100);

  typingTimeouts.push(t1, t2, t3, t4);
}

/* =========================
   ANIMAÇÕES POR PÁGINA
========================= */
function runPageAnimations(page) {
  animateTypeTargets(page);
  animatePhotos(page);

  if (page.id === "page3") {
    animateRivalryPage(page);
  }
}

/* =========================
   TROCA DE PÁGINA
========================= */
function activatePage(pageId) {
  const current = document.getElementById(currentPageId);
  const next = document.getElementById(pageId);

  if (!next || currentPageId === pageId) return;

  clearTypingEffects();

  if (isMobile()) {
    pages.forEach((page) => {
      page.classList.remove("active", "leaving");
      resetPageAnimations(page);
    });

    next.classList.add("active");
    currentPageId = pageId;
    runPageAnimations(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
    return;
  }

  current.classList.add("leaving");

  setTimeout(() => {
    pages.forEach((page) => {
      page.classList.remove("active", "leaving");
      resetPageAnimations(page);
    });

    next.classList.add("active");
    currentPageId = pageId;
    runPageAnimations(next);
  }, 380);
}

nextButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const nextPage = button.getAttribute("data-next");
    activatePage(nextPage);
  });
});

prevButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const prevPage = button.getAttribute("data-prev");
    activatePage(prevPage);
  });
});

/* =========================
   CORAÇÕES FLUTUANDO
========================= */
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "floating-heart";
  heart.textContent = "❤";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = `${Math.random() * 16 + 12}px`;
  heart.style.animationDuration = `${Math.random() * 5 + 7}s`;
  heart.style.opacity = `${Math.random() * 0.45 + 0.18}`;
  heartsBg.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 13000);
}

setInterval(createHeart, isMobile() ? 700 : 420);

/* =========================
   REINICIALIZAR AO REDIMENSIONAR
========================= */
let resizeTimeout;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimeout);
  resizeTimeout = setTimeout(() => {
    const currentPage = document.getElementById(currentPageId);
    clearTypingEffects();
    resetPageAnimations(currentPage);
    runPageAnimations(currentPage);
  }, 250);
});

/* =========================
   INÍCIO
========================= */
pages.forEach((page) => resetPageAnimations(page));
runPageAnimations(document.getElementById("page1"));
