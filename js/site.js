document.addEventListener("DOMContentLoaded", () => {
  const html = document.documentElement;
  const themeBtn = document.getElementById("themeToggle");
  const langBtn = document.getElementById("langToggle");

  function syncButtons() {
    const lang = html.getAttribute("lang") || "tr";
    const theme = html.getAttribute("data-theme") || "light";
    if (langBtn) {
      langBtn.textContent = lang === "tr" ? "EN" : "TR";
      langBtn.title = lang === "tr" ? "Switch to English" : "Türkçe'ye geç";
    }
    if (themeBtn) {
      themeBtn.textContent = theme === "dark" ? "☼" : "☾";
      themeBtn.title = theme === "dark" ? "Açık görünüm" : "Koyu görünüm";
    }
  }

  syncButtons();

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
      html.setAttribute("data-theme", next);
      localStorage.setItem("mac_theme", next);
      syncButtons();
    });
  }

  if (langBtn) {
    langBtn.addEventListener("click", () => {
      const next = html.getAttribute("lang") === "tr" ? "en" : "tr";
      html.setAttribute("lang", next);
      localStorage.setItem("mac_lang", next);
      syncButtons();
    });
  }

  // Category filter on projects.html
  const tabs = document.querySelectorAll("[data-filter-btn]");
  const items = document.querySelectorAll("[data-cat]");
  if (tabs.length && items.length) {
    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        tabs.forEach((t) => t.classList.remove("active"));
        tab.classList.add("active");
        const target = tab.getAttribute("data-filter-btn");
        items.forEach((item) => {
          const cats = item.getAttribute("data-cat").split(" ");
          item.style.display = target === "all" || cats.includes(target) ? "block" : "none";
        });
      });
    });
  }

  // Automatically reveal project images if present & attach lightbox
  const lightbox = document.createElement("div");
  lightbox.className = "lightbox";
  const lbImg = document.createElement("img");
  lightbox.appendChild(lbImg);
  lightbox.addEventListener("click", () => lightbox.classList.remove("open"));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") lightbox.classList.remove("open");
  });
  document.body.appendChild(lightbox);

  document.querySelectorAll("[data-auto-photo]").forEach((slot) => {
    const imgs = slot.querySelectorAll("img");
    imgs.forEach((img) => {
      const fig = img.closest(".case-figure") || img;
      const reveal = () => {
        if (img.naturalWidth > 0) {
          slot.classList.add("loaded");
          fig.style.display = "";
          img.addEventListener("click", () => {
            lbImg.src = img.src;
            lbImg.alt = img.alt || "";
            lightbox.classList.add("open");
          });
        } else {
          fig.style.display = "none";
        }
      };
      img.addEventListener("load", reveal);
      img.addEventListener("error", () => {
        fig.style.display = "none";
      });
      if (img.complete) reveal();
    });
  });
});
