document.addEventListener("DOMContentLoaded", () => {
  const bar = document.querySelector(".scroll-download-bar");
  const closeButton = bar?.querySelector("button");
  const headers = document.querySelectorAll(".site-header, .savings-header");

  if (!bar || !closeButton || headers.length === 0) return;

  let lastScrollY = window.scrollY;
  let dismissed = false;
  let animationFramePending = false;

  const hideBar = () => {
    bar.classList.remove("is-visible");
    bar.setAttribute("aria-hidden", "true");
  };

  const showBar = () => {
    bar.classList.add("is-visible");
    bar.setAttribute("aria-hidden", "false");
  };

  const updateScrollState = () => {
    const scrollY = window.scrollY;
    const delta = scrollY - lastScrollY;
    const scrollThreshold = Math.min(
      160,
      Math.max(8, document.documentElement.scrollHeight - window.innerHeight - 8)
    );

    if (scrollY <= 24) {
      hideBar();
      dismissed = false;
      headers.forEach((header) => {
        header.classList.remove("is-hidden", "is-scroll-pinned");
      });
      lastScrollY = scrollY;
      return;
    }

    if (Math.abs(delta) < 4) return;

    if (delta > 0) {
      if (scrollY > scrollThreshold) {
        headers.forEach((header) => {
          header.classList.add("is-hidden");
          header.classList.remove("is-scroll-pinned");
        });
        if (!dismissed) showBar();
      }
    } else {
      hideBar();
      dismissed = false;
      headers.forEach((header) => {
        header.classList.remove("is-hidden");
        if (header.matches(".banking-site .site-header, .savings-header")) {
          header.classList.add("is-scroll-pinned");
        }
      });
    }

    lastScrollY = scrollY;
  };

  window.addEventListener("scroll", () => {
    if (animationFramePending) return;
    animationFramePending = true;
    window.requestAnimationFrame(() => {
      updateScrollState();
      animationFramePending = false;
    });
  }, { passive: true });

  closeButton.addEventListener("click", () => {
    dismissed = true;
    hideBar();
    closeButton.blur();
  });
});
