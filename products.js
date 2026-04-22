document.addEventListener("DOMContentLoaded", async () => {
    if (document.body.dataset.page !== "products") return;
  
    const productsGrid = document.getElementById("productsGrid");
    const emptyState = document.getElementById("emptyProducts");
    const searchInput = document.getElementById("searchInput");
    const categoryFilter = document.getElementById("categoryFilter");
    const sortFilter = document.getElementById("sortFilter");
  
    let allProducts = [];
  
    try {
      allProducts = await fetchProducts();
      setupCategories(allProducts);
      applyInitialCategoryFromURL();
      renderProducts(allProducts);
    } catch {
      productsGrid.innerHTML = `<div class="empty-state"><h3>تعذر تحميل المنتجات</h3></div>`;
    }
  
    searchInput.addEventListener("input", () => renderProducts(allProducts));
    categoryFilter.addEventListener("change", () => renderProducts(allProducts));
    sortFilter.addEventListener("change", () => renderProducts(allProducts));
  
    function setupCategories(products) {
      const categories = [...new Set(products.map(p => p.category))];
      categories.forEach(category => {
        const option = document.createElement("option");
        option.value = category;
        option.textContent = category;
        categoryFilter.appendChild(option);
      });
    }
  
    function applyInitialCategoryFromURL() {
      const categoryFromURL = getQueryParam("category");
      if (categoryFromURL) {
        categoryFilter.value = categoryFromURL;
      }
    }
  
    function renderProducts(products) {
      const query = searchInput.value.trim().toLowerCase();
      const category = categoryFilter.value;
      const sort = sortFilter.value;
  
      let filtered = [...products].filter(product => {
        const matchesSearch =
          product.name.toLowerCase().includes(query) ||
          product.category.toLowerCase().includes(query) ||
          product.description.toLowerCase().includes(query) ||
          product.tags.join(" ").toLowerCase().includes(query);
  
        const matchesCategory = category === "الكل" || product.category === category;
  
        return matchesSearch && matchesCategory;
      });
  
      if (sort === "name-asc") {
        filtered.sort((a, b) => a.name.localeCompare(b.name, "ar"));
      } else if (sort === "price-asc") {
        filtered.sort((a, b) => a.price - b.price);
      } else if (sort === "price-desc") {
        filtered.sort((a, b) => b.price - a.price);
      }
  
      if (!filtered.length) {
        productsGrid.innerHTML = "";
        emptyState.classList.remove("hidden");
        return;
      }
  
      emptyState.classList.add("hidden");
      productsGrid.innerHTML = filtered.map(createProductCard).join("");
      bindProductCardEvents(allProducts);
      initReveal();
    }
  });