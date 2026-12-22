window.AL_SAAD_LOGO_SRC = "https://cdn.imagetourls.com/image/19DE2BhL4.png";
window.AL_SAAD_LOGO_FALLBACK = "./logo.png";

(function () {
  function run() {
    const src = window.AL_SAAD_LOGO_SRC;
    const fallback = window.AL_SAAD_LOGO_FALLBACK;

    const icon = document.querySelector('link[rel="icon"]');
    if (icon) icon.href = src;

    const ids = ["headerLogo", "heroBannerImg"];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.src = src;
      el.onerror = () => {
        if (el.src !== fallback) el.src = fallback;
      };
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
