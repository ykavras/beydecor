(() => {
  const root = document.documentElement;
  root.classList.remove("no-js");

  // Theme toggle (ilk değer <head> içindeki inline script ile atanır)
  document.querySelector(".theme-toggle")?.addEventListener("click", () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    localStorage.setItem("theme", next);
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "dark" ? "#0f0f0e" : "#f6f3ee");
  });

  // Header shadow on scroll
  const header = document.querySelector(".site-header");
  const onScroll = () => header.classList.toggle("is-scrolled", scrollY > 12);
  onScroll();
  addEventListener("scroll", onScroll, { passive: true });

  // Mobile menu
  const nav = document.getElementById("nav");
  const menuBtn = document.querySelector(".menu-toggle");
  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
  };
  menuBtn?.addEventListener("click", () => setMenu(!nav.classList.contains("is-open")));
  nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));

  // Reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

  // Gallery filter
  const items = [...document.querySelectorAll(".gallery-item")];
  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".filter-btn").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      const f = btn.dataset.filter;
      items.forEach((it) => { it.hidden = f !== "all" && it.dataset.cat !== f; });
    });
  });

  // Lightbox
  const lb = document.getElementById("lightbox");
  const lbImg = lb.querySelector("img");
  const lbCap = lb.querySelector("p");
  let current = 0;
  const visible = () => items.filter((it) => !it.hidden);
  const show = (i) => {
    const list = visible();
    current = (i + list.length) % list.length;
    const img = list[current].querySelector("img");
    lbImg.src = img.dataset.full;
    lbImg.alt = img.alt;
    lbCap.textContent = list[current].querySelector("figcaption").textContent;
  };
  items.forEach((it) => {
    it.addEventListener("click", () => { show(visible().indexOf(it)); lb.showModal(); });
    it.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); it.click(); } });
  });
  lb.querySelector(".lb-close").addEventListener("click", () => lb.close());
  lb.querySelector(".lb-prev").addEventListener("click", () => show(current - 1));
  lb.querySelector(".lb-next").addEventListener("click", () => show(current + 1));
  lb.addEventListener("click", (e) => { if (e.target.classList.contains("lightbox-inner")) lb.close(); });
  lb.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") show(current - 1);
    if (e.key === "ArrowRight") show(current + 1);
  });

  // Teklif formu -> WhatsApp mesajı (sunucu gerekmez)
  const form = document.getElementById("quote-form");
  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const labels = JSON.parse(form.dataset.labels);
    const text = [
      labels.intro,
      `${labels.name}: ${d.get("name")}`,
      `${labels.phone}: ${d.get("phone")}`,
      `${labels.room}: ${d.get("room")}`,
      d.get("message") ? `${labels.message}: ${d.get("message")}` : "",
    ].filter(Boolean).join("\n");
    window.open(`https://wa.me/${form.dataset.wa}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
