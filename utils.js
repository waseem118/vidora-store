async function fetchProducts() {
    const response = await fetch(STORE_CONFIG.productsPath);
    if (!response.ok) throw new Error("تعذر تحميل المنتجات");
    return await response.json();
  }
  
  function formatPrice(value) {
    return `${Number(value).toLocaleString("en-US")} ${STORE_CONFIG.currency}`;
  }
  
  function getCart() {
    return JSON.parse(localStorage.getItem(STORE_CONFIG.storageKeys.cart)) || [];
  }
  
  function saveCart(cart) {
    localStorage.setItem(STORE_CONFIG.storageKeys.cart, JSON.stringify(cart));
    updateCartCount();
  }
  
  function getWishlist() {
    return JSON.parse(localStorage.getItem(STORE_CONFIG.storageKeys.wishlist)) || [];
  }
  
  function saveWishlist(wishlist) {
    localStorage.setItem(STORE_CONFIG.storageKeys.wishlist, JSON.stringify(wishlist));
  }
  
  function updateCartCount() {
    const count = getCart().reduce((sum, item) => sum + item.quantity, 0);
    document.querySelectorAll("#cartCount").forEach(el => el.textContent = count);
  }
  
  function addToCart(product) {
    const cart = getCart();
    const existing = cart.find(item => item.id === product.id);
  
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        slug: product.slug,
        price: product.price,
        image: product.images[0],
        quantity: 1
      });
    }
  
    saveCart(cart);
    showToast("تمت إضافة المنتج إلى السلة");
  }
  
  function toggleWishlist(product) {
    const wishlist = getWishlist();
    const exists = wishlist.find(item => item.id === product.id);
  
    if (exists) {
      const updated = wishlist.filter(item => item.id !== product.id);
      saveWishlist(updated);
      showToast("تم حذف المنتج من المفضلة");
      return false;
    } else {
      wishlist.push({
        id: product.id,
        name: product.name,
        slug: product.slug,
        price: product.price,
        image: product.images[0],
        category: product.category
      });
      saveWishlist(wishlist);
      showToast("تمت إضافة المنتج إلى المفضلة");
      return true;
    }
  }
  
  function isInWishlist(productId) {
    return getWishlist().some(item => item.id === productId);
  }
  
  function getQueryParam(key) {
    const params = new URLSearchParams(window.location.search);
    return params.get(key);
  }
  
  function escapeHtml(str = "") {
    return str
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }
  
  function showToast(message) {
    let toast = document.getElementById("globalToast");
  
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "globalToast";
      toast.style.cssText = `
        position: fixed;
        left: 20px;
        bottom: 20px;
        background: rgba(42,33,35,.95);
        color: #fff;
        padding: 14px 18px;
        border-radius: 16px;
        z-index: 9999;
        box-shadow: 0 10px 30px rgba(0,0,0,.22);
        opacity: 0;
        transform: translateY(10px);
        transition: .25s ease;
        font-family: Cairo, sans-serif;
        max-width: 320px;
      `;
      document.body.appendChild(toast);
    }
  
    toast.textContent = message;
    toast.style.opacity = "1";
    toast.style.transform = "translateY(0)";
  
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.style.opacity = "0";
      toast.style.transform = "translateY(10px)";
    }, 2200);
  }
  
  function createProductCard(product) {
    const wishActive = isInWishlist(product.id);
  
    return `
      <article class="product-card reveal">
        <div class="product-media">
          <img src="${product.images[0]}" alt="${escapeHtml(product.name)}" />
        </div>
        <div class="product-body">
          <span class="product-category">${escapeHtml(product.category)}</span>
          <h3 class="product-title">${escapeHtml(product.name)}</h3>
          <div class="product-price">${formatPrice(product.price)}</div>
          <div class="card-actions">
            <a class="small-btn" href="product.html?slug=${encodeURIComponent(product.slug)}">عرض التفاصيل</a>
            <button class="small-btn primary add-cart-btn" data-id="${product.id}">إضافة إلى السلة</button>
            <button class="icon-btn wishlist-btn" data-id="${product.id}">
              ${wishActive ? "♥" : "♡"}
            </button>
          </div>
        </div>
      </article>
    `;
  }