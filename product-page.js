document.addEventListener("DOMContentLoaded", async () => {
    if (document.body.dataset.page !== "product") return;
  
    const wrapper = document.getElementById("productDetails");
    const slug = getQueryParam("slug");
  
    if (!slug) {
      wrapper.innerHTML = `<div class="empty-state"><h3>المنتج غير موجود</h3></div>`;
      return;
    }
  
    try {
      const products = await fetchProducts();
      const product = products.find(item => item.slug === slug);
  
      if (!product) {
        wrapper.innerHTML = `<div class="empty-state"><h3>المنتج غير موجود</h3></div>`;
        return;
      }
  
      renderProduct(product);
    } catch {
      wrapper.innerHTML = `<div class="empty-state"><h3>تعذر تحميل بيانات المنتج</h3></div>`;
    }
  
    function renderProduct(product) {
      const available = product.availability === "متوفر";
  
      wrapper.innerHTML = `
        <div class="product-layout">
          <div class="gallery-card">
            <div class="main-image">
              <img id="activeProductImage" src="${product.images[0]}" alt="${escapeHtml(product.name)}" />
            </div>
            <div class="thumb-grid">
              ${product.images.map((image, index) => `
                <button class="thumb-btn ${index === 0 ? "active" : ""}" data-image="${image}">
                  <img src="${image}" alt="${escapeHtml(product.name)}" />
                </button>
              `).join("")}
            </div>
          </div>
  
          <div class="product-info-card">
            <span class="product-category">${escapeHtml(product.category)}</span>
            <h1>${escapeHtml(product.name)}</h1>
            <div class="product-price">${formatPrice(product.price)}</div>
            <span class="availability ${available ? "available" : "unavailable"}">
              ${product.availability}
            </span>
  
            <p>${escapeHtml(product.description)}</p>
  
          
  
            <div class="product-actions">
              <button id="addToCartSingle" class="btn btn-primary">إضافة إلى السلة</button>
              <button id="toggleWishlistSingle" class="btn btn-outline">${isInWishlist(product.id) ? "حذف من المفضلة" : "إضافة إلى المفضلة"}</button>
            </div>
          </div>
        </div>
      `;
  
      document.querySelectorAll(".thumb-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          document.getElementById("activeProductImage").src = btn.dataset.image;
          document.querySelectorAll(".thumb-btn").forEach(b => b.classList.remove("active"));
          btn.classList.add("active");
        });
      });
  
      document.getElementById("addToCartSingle").addEventListener("click", () => {
        addToCart(product);
      });
  
      document.getElementById("toggleWishlistSingle").addEventListener("click", (e) => {
        const active = toggleWishlist(product);
        e.target.textContent = active ? "حذف من المفضلة" : "إضافة إلى المفضلة";
      });
    }
  });