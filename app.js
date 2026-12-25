(() => {
  // 1. Mobile Sticky Conversion Bar (<768px): slides in after hero CTA scrolls out of view
  const heroCta = document.getElementById("hero-cta");
  const stickyBar = document.getElementById("mobile-sticky-bar");

  if (heroCta && stickyBar && "IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry.isIntersecting && entry.boundingClientRect.top < 0) {
          stickyBar.classList.add("is-visible");
        } else {
          stickyBar.classList.remove("is-visible");
        }
      },
      { threshold: 0 }
    );
    observer.observe(heroCta);
  }

  // 2. Click-to-Play YouTube Facade (zero iframe load until user clicks)
  const facades = document.querySelectorAll(".video-facade[data-video-id]");
  facades.forEach((facade) => {
    const activate = () => {
      if (facade.dataset.loaded === "1") return;
      facade.dataset.loaded = "1";
      const id = facade.dataset.videoId;
      const title = facade.dataset.videoTitle || "YouTube Video";
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube.com/embed/${encodeURIComponent(id)}?autoplay=1&rel=0`;
      iframe.title = title;
      iframe.allow =
        "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      facade.innerHTML = "";
      facade.appendChild(iframe);
    };

    facade.addEventListener("click", activate);
    const btn = facade.querySelector("button");
    if (btn) {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        activate();
      });
    }
  });
})();
