document.addEventListener("DOMContentLoaded", async () => {
    if (document.body.dataset.page !== "cart") return;
  
    const cartItemsEl = document.getElementById("cartItems");
    const emptyCartEl = document.getElementById("emptyCart");
    const summaryItemsEl = document.getElementById("summaryItems");
    const summaryTotalEl = document.getElementById("summaryTotal");
    const checkoutForm = document.getElementById("checkoutForm");
  
    renderCart();
  
    checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const cart = getCart();
  
      if (!cart.length) {
        showToast("السلة فارغة");
        return;
      }
  
      const customer = {
        name: document.getElementById("customerName").value.trim(),
        phone: document.getElementById("customerPhone").value.trim(),
        city: document.getElementById("customerCity").value.trim(),
        address: document.getElementById("customerAddress").value.trim(),
        notes: document.getElementById("customerNotes").value.trim()
      };
  
      const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
      const productsText = cart.map((item, index) => {
        return `${index + 1}- ${item.name}
  الكمية: ${item.quantity}
  السعر: ${formatPrice(item.price)}
  الإجمالي الفرعي: ${formatPrice(item.price * item.quantity)}`;
      }).join("\n\n");
  
      const message = `مرحبًا، أود إتمام الطلب من ${STORE_CONFIG.storeName} - ${STORE_CONFIG.storeNameAr}
  
  تفاصيل المنتجات:
  ${productsText}
  
  الإجمالي النهائي: ${formatPrice(total)}
  
  بيانات العميل:
  الاسم الكامل: ${customer.name}
  رقم الهاتف: ${customer.phone}
  المدينة: ${customer.city}
  العنوان: ${customer.address}
  الملاحظات: ${customer.notes || "لا توجد"}`;
  
      const whatsappURL = `https://wa.me/${STORE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
      window.open(whatsappURL, "_blank");
    });
  
    function renderCart() {
      const cart = getCart();
  
      if (!cart.length) {
        cartItemsEl.innerHTML = "";
        emptyCartEl.classList.remove("hidden");
        summaryItemsEl.textContent = "0";
        summaryTotalEl.textContent = formatPrice(0);
        return;
      }
  
      emptyCartEl.classList.add("hidden");
  
      cartItemsEl.innerHTML = cart.map(item => `
        <article class="cart-item">
          <img src="${item.image}" alt="${escapeHtml(item.name)}" />
          <div>
            <h3>${escapeHtml(item.name)}</h3>
            <p>${formatPrice(item.price)}</p>
            <div class="qty-box">
              <button class="decrease-btn" data-id="${item.id}">-</button>
              <strong>${item.quantity}</strong>
              <button class="increase-btn" data-id="${item.id}">+</button>
            </div>
          </div>
          <div>
            <div class="product-price">${formatPrice(item.price * item.quantity)}</div>
            <button class="small-btn remove-btn" data-id="${item.id}">حذف</button>
          </div>
        </article>
      `).join("");
  
      const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
      const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  
      summaryItemsEl.textContent = totalItems;
      summaryTotalEl.textContent = formatPrice(total);
  
      bindCartActions();
    }
  
    function bindCartActions() {
      document.querySelectorAll(".increase-btn").forEach(btn => {
        btn.addEventListener("click", () => updateQuantity(Number(btn.dataset.id), 1));
      });
  
      document.querySelectorAll(".decrease-btn").forEach(btn => {
        btn.addEventListener("click", () => updateQuantity(Number(btn.dataset.id), -1));
      });
  
      document.querySelectorAll(".remove-btn").forEach(btn => {
        btn.addEventListener("click", () => removeItem(Number(btn.dataset.id)));
      });
    }
  
    function updateQuantity(id, change) {
      const cart = getCart();
      const item = cart.find(i => i.id === id);
      if (!item) return;
  
      item.quantity += change;
      if (item.quantity <= 0) {
        const updated = cart.filter(i => i.id !== id);
        saveCart(updated);
      } else {
        saveCart(cart);
      }
      renderCart();
    }
  
    function removeItem(id) {
      const updated = getCart().filter(item => item.id !== id);
      saveCart(updated);
      renderCart();
      showToast("تم حذف المنتج من السلة");
    }
  });