document.addEventListener("DOMContentLoaded", async () => {
    if (document.body.dataset.page !== "wishlist") return;
  
    const grid = document.getElementById("wishlistGrid");
    const emptyEl = document.getElementById("emptyWishlist");
  
    try {
      const allProducts = await fetchProducts();
      renderWishlist(allProducts);
    } catch {
      grid.innerHTML = `<div class="empty-state"><h3>تعذر تحميل المفضلة</h3></div>`;
    }
  
    function renderWishlist(allProducts) {
      const wishlist = getWishlist();
      const ids = wishlist.map(item => item.id);
      const matchedProducts = allProducts.filter(product => ids.includes(product.id));
  
      if (!matchedProducts.length) {
        grid.innerHTML = "";
        emptyEl.classList.remove("hidden");
        return;
      }
  
      emptyEl.classList.add("hidden");
      grid.innerHTML = matchedProducts.map(createProductCard).join("");
      bindProductCardEvents(allProducts);
  
      document.querySelectorAll(".wishlist-btn").forEach(btn => {
        btn.addEventListener("click", () => {
          renderWishlist(allProducts);
        });
      });
  
      initReveal();
    }
  });