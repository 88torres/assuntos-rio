const pages = document.querySelectorAll(".page");
const nextButtons = document.querySelectorAll("[data-next]");
const prevButtons = document.querySelectorAll("[data-prev]");
const heartsBg = document.getElementById("heartsBg");

let currentPageId = "page1";

function animateTypeTargets(page) {
  const targets = page.querySelectorAll(".type-target");
  let delay = 0;

  targets.forEach((target) => {
    const fullText = target.getAttribute("data-text") || "";
    target.textContent = "";
    target.classList.remove("done");
    target.classList.add("typing");

    setTimeout(() => {
      typeText(target, fullText, 14);
    }, delay);

    delay += Math.max(700, fullText.length * 16);
  });
}

function typeText(element, text, speed = 16) {
  let i = 0;

  function write() {
    if (i < text.length) {
      element.textContent += text.charAt(i);
      i++;
      setTimeout(write, speed);
    } else {
      element.classList.remove("typing");
      element.classList.add("done");
    }
  }

  write();
}

function animatePhotos(page) {
  const photos = page.querySelectorAll(".reveal-photo");
  photos.forEach((photo, index) => {
    photo.classList.remove("show");
    setTimeout(() => {
      photo.classList.add("show");
    }, 180 + index * 180);
  });
}

function activatePage(pageId) {
  const current = document.getElementById(currentPageId);
  const next = document.getElementById(pageId);

  if (!next || currentPageId === pageId) return;

  current.classList.add("leaving");

  setTimeout(() => {
    pages.forEach((page) => {
      page.classList.remove("active", "leaving");
    });

    next.classList.add("active");
    currentPageId = pageId;

    animateTypeTargets(next);
    animatePhotos(next);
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

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "floating-heart";
  heart.textContent = "❤";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = (Math.random() * 18 + 12) + "px";
  heart.style.animationDuration = (Math.random() * 5 + 7) + "s";
  heart.style.opacity = Math.random() * 0.5 + 0.2;
  heartsBg.appendChild(heart);

  setTimeout(() => heart.remove(), 13000);
}

setInterval(createHeart, 420);

animateTypeTargets(document.getElementById("page1"));
animatePhotos(document.getElementById("page1"));