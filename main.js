document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initNav();
    updateCartCount();
    setYear();
    initReveal();
    initHomeFeatured();
  });
  
  function initTheme() {
    const themeBtn = document.getElementById("themeToggle");
    const savedTheme = localStorage.getItem(STORE_CONFIG.storageKeys.theme);
  
    if (savedTheme === "dark") {
      document.body.classList.add("dark-mode");
    }
  
    if (themeBtn) {
      themeBtn.textContent = document.body.classList.contains("dark-mode") ? "☀" : "☾";
      themeBtn.addEventListener("click", () => {
        document.body.classList.toggle("dark-mode");
        const isDark = document.body.classList.contains("dark-mode");
        localStorage.setItem(STORE_CONFIG.storageKeys.theme, isDark ? "dark" : "light");
        themeBtn.textContent = isDark ? "☀" : "☾";
      });
    }
  }
  
  function initNav() {
    const navToggle = document.getElementById("navToggle");
    const mainNav = document.getElementById("mainNav");
  
    if (navToggle && mainNav) {
      navToggle.addEventListener("click", () => {
        mainNav.classList.toggle("open");
      });
    }
  }
  
  function setYear() {
    document.querySelectorAll("#year").forEach(el => {
      el.textContent = new Date().getFullYear();
    });
  }
  
  function initReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;
  
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) entry.target.classList.add("visible");
      });
    }, { threshold: 0.15 });
  
    items.forEach(item => observer.observe(item));
  }
  
  async function initHomeFeatured() {
    if (document.body.dataset.page !== "home") return;
  
    const container = document.getElementById("featuredProducts");
    if (!container) return;
  
    try {
      const products = await fetchProducts();
      const featured = products.filter(item => item.featured).slice(0, 4);
      container.innerHTML = featured.map(createProductCard).join("");
      bindProductCardEvents(products);
      initReveal();
    } catch {
      container.innerHTML = `<div class="empty-state"><h3>تعذر تحميل المنتجات</h3></div>`;
    }
  }
  
  function bindProductCardEvents(products) {
    document.querySelectorAll(".add-cart-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const product = products.find(p => p.id === Number(btn.dataset.id));
        if (product) addToCart(product);
      });
    });
  
    document.querySelectorAll(".wishlist-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        const product = products.find(p => p.id === Number(btn.dataset.id));
        if (!product) return;
        const active = toggleWishlist(product);
        btn.textContent = active ? "♥" : "♡";
      });
    });
  }