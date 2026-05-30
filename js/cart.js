// 1. Core Products Database for eNVision (strictly matches ProductPage.png specifications)
const PRODUCTS_DB = {
  "p1": {
    id: "p1",
    name: "PARZIN PZ66009 Eyeglasses",
    tag: "Parzin",
    description: "A timeless round-frame design crafted for everyday comfort and elegance. Perfect for both casual and professional occasions.",
    price: 550000,
    originalPrice: 750000,
    image: "assets/images/Products/PARZIN PZ66009 Eyeglasses.png"
  },
  "p2": {
    id: "p2",
    name: "PARZIN 61050 Eyeglasses",
    tag: "Parzin",
    description: "A timeless round-frame design crafted for everyday comfort and elegance. Perfect for both casual and professional occasions.",
    price: 750000,
    originalPrice: 1250000,
    image: "assets/images/Products/PARZIN 61050 Eyeglasses.png"
  },
  "p3": {
    id: "p3",
    name: "DANDELION DLN02",
    tag: "Dandelion",
    description: "A timeless round-frame design crafted for everyday comfort and elegance. Perfect for both casual and professional occasions.",
    price: 750000,
    originalPrice: 1250000,
    image: "assets/images/Products/DANDELION DLN02.png"
  },
  "p4": {
    id: "p4",
    name: "TOCCO TOSCANO TT1011",
    tag: "Tocco",
    description: "A timeless round-frame design crafted for everyday comfort and elegance. Perfect for both casual and professional occasions.",
    price: 1000000,
    originalPrice: 1450000,
    image: "assets/images/Products/TOCCO TOSCANO TT1011.png"
  },
  "p5": {
    id: "p5",
    name: "PARZIN PZ66234 Eyeglasses",
    tag: "Parzin",
    description: "Stylish square-frame eyewear crafted for confident and contemporary looks with exceptional comfort.",
    price: 299000,
    originalPrice: null,
    image: "assets/images/Products/PARZIN PZ66234 Eyeglasses.png"
  },
  "p6": {
    id: "p6",
    name: "PARZIN PZ66318 Eyeglasses",
    tag: "Parzin",
    description: "Durable optical glasses featuring premium materials and ergonomic comfort for long-lasting performance.",
    price: 680000,
    originalPrice: null,
    image: "assets/images/Products/PARZIN PZ66318 Eyeglasses.png"
  },
  "p7": {
    id: "p7",
    name: "DANDELION DL8815",
    tag: "Dandelion",
    description: "Minimalist frame designed for everyday versatility and durability with a clean aesthetic.",
    price: 499000,
    originalPrice: null,
    image: "assets/images/Products/DANDELION DL8815.png"
  },
  "p8": {
    id: "p8",
    name: "TOCCO TOSCANO TT1059",
    tag: "Tocco",
    description: "Elegant titanium-inspired design with lightweight construction and superior wearing comfort experience.",
    price: 1599000,
    originalPrice: null,
    image: "assets/images/Products/TOCCO TOSCANO TT1059.png"
  }
};

// 2. Cart Operations Class & Functions
const Cart = {
  get() {
    const data = localStorage.getItem('envision_cart');
    if (!data) return [];
    try {
      return JSON.parse(data);
    } catch (e) {
      return [];
    }
  },

  save(cart) {
    localStorage.setItem('envision_cart', JSON.stringify(cart));
  },

  add(productId, quantity = 1) {
    if (!PRODUCTS_DB[productId]) return;
    const cart = this.get();
    const existing = cart.find(item => item.productId === productId);
    
    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({
        productId,
        quantity,
        checked: true // items checked by default in the cart page
      });
    }
    this.save(cart);
    this.updateNavbarCounter();
    if (window.showToast) {
      window.showToast('Product added to your Cart!');
    }
  },

  remove(productId) {
    let cart = this.get();
    cart = cart.filter(item => item.productId !== productId);
    this.save(cart);
    this.updateNavbarCounter();
    this.renderAll();
  },

  updateQuantity(productId, qty) {
    if (qty < 1) return;
    const cart = this.get();
    const existing = cart.find(item => item.productId === productId);
    if (existing) {
      existing.quantity = qty;
      this.save(cart);
      this.renderAll();
    }
  },

  toggleCheck(productId) {
    const cart = this.get();
    const existing = cart.find(item => item.productId === productId);
    if (existing) {
      existing.checked = !existing.checked;
      this.save(cart);
      this.renderAll();
    }
  },

  clear() {
    localStorage.removeItem('envision_cart');
    this.updateNavbarCounter();
  },

  updateNavbarCounter() {
    const cart = this.get();
    // Sum total quantity of items
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const orderNowBtn = document.querySelector('.btn-order-now');
    const orderNowMobile = document.querySelector('.btn-order-now-mobile');
    
    if (orderNowBtn) {
      if (count > 0) {
        orderNowBtn.innerHTML = `Order Now! (${count})`;
      } else {
        orderNowBtn.innerHTML = `Order Now!`;
      }
    }
    
    if (orderNowMobile) {
      if (count > 0) {
        orderNowMobile.innerHTML = `Order Now! (${count})`;
      } else {
        orderNowMobile.innerHTML = `Order Now!`;
      }
    }
  },

  // Compute pricing totals for selected/checked items in cart
  computeTotals() {
    const cart = this.get();
    const serviceFee = 2000; // Flat service fee from Checkout.png (Rp. 2.000)
    let productSubtotal = 0;
    let itemCount = 0;
    
    cart.forEach(item => {
      if (item.checked && PRODUCTS_DB[item.productId]) {
        productSubtotal += PRODUCTS_DB[item.productId].price * item.quantity;
        itemCount += item.quantity;
      }
    });
    
    // Add-on calculations from the DOM checkboxes (checkout state)
    const addons = {
      "blue-light": 150000,
      "anti-rad": 200000,
      "hydrophobic": 120000,
      "warranty": 180000
    };
    
    let addonsSubtotal = 0;
    Object.keys(addons).forEach(key => {
      const checkbox = document.querySelector(`.checkbox-group input[value="${key}"]`);
      if (checkbox && checkbox.checked) {
        addonsSubtotal += addons[key];
      }
    });
    
    const total = (productSubtotal > 0 || addonsSubtotal > 0) ? (productSubtotal + addonsSubtotal + serviceFee) : 0;
    
    return {
      itemCount,
      productSubtotal,
      addonsSubtotal,
      serviceFee,
      total
    };
  },

  // Main UI Render Router (handles cart.html pages or components)
  renderAll() {
    const cartListEl = document.getElementById('cart-list-container');
    const checkoutSummaryListEl = document.getElementById('summary-items-list');
    
    // Dynamic path resolution helper for pages folder structure
    const isInsidePages = window.location.pathname.indexOf('/pages/') !== -1 || window.location.pathname.indexOf('\\pages\\') !== -1 || window.location.pathname.indexOf('/pages') !== -1 || window.location.pathname.indexOf('\\pages') !== -1;
    const imgPrefix = isInsidePages ? '../' : '';
    
    // 1. Render in Cart View (Order Page Step 1)
    if (cartListEl) {
      const cart = this.get();
      if (cart.length === 0) {
        cartListEl.innerHTML = `
          <div class="cart-empty-message">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="9" cy="21" r="1"></circle>
              <circle cx="20" cy="21" r="1"></circle>
              <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            <p style="font-size: 16px; font-weight: 600; margin-bottom: 8px;">Your Shopping Cart is Empty</p>
            <p style="font-size: 13px; margin-bottom: 24px;">Explore our premium collections to select your glasses.</p>
            <a href="${isInsidePages ? 'product.html' : 'pages/product.html'}" class="btn-explore" style="margin-top: 0;">Browse Products</a>
          </div>
        `;
        // Hide checkout button if empty
        const chkBtnRow = document.getElementById('cart-actions-row');
        if (chkBtnRow) chkBtnRow.style.display = 'none';
      } else {
        // Show actions row
        const chkBtnRow = document.getElementById('cart-actions-row');
        if (chkBtnRow) chkBtnRow.style.display = 'flex';
        
        let html = '';
        cart.forEach(item => {
          const product = PRODUCTS_DB[item.productId];
          if (!product) return;
          
          const strikeHtml = product.originalPrice 
            ? `<span class="cart-item-price-strike">Rp. ${product.originalPrice.toLocaleString('id-ID')}</span>` 
            : '';
            
          html += `
            <div class="cart-item" data-id="${product.id}">
              <div class="cart-checkbox-wrapper">
                <input type="checkbox" class="cart-checkbox" ${item.checked ? 'checked' : ''} onclick="Cart.toggleCheck('${product.id}')">
              </div>
              <div class="cart-item-image-box">
                <img src="${imgPrefix}${product.image}" alt="${product.name}" class="cart-item-image">
              </div>
              <div class="cart-item-info">
                <div style="font-size: 11px; font-weight: 600; color: var(--accent-color); text-transform: uppercase; margin-bottom: 4px;">${product.tag}</div>
                <h3 class="cart-item-name">${product.name}</h3>
                <p class="cart-item-desc">${product.description}</p>
                <div class="cart-item-price">Rp. ${product.price.toLocaleString('id-ID')} ${strikeHtml}</div>
              </div>
              <div class="cart-item-actions">
                <div class="qty-control">
                  <button class="btn-qty" onclick="Cart.updateQuantity('${product.id}', ${item.quantity - 1})">-</button>
                  <span class="qty-val">${item.quantity}</span>
                  <button class="btn-qty" onclick="Cart.updateQuantity('${product.id}', ${item.quantity + 1})">+</button>
                </div>
                <button class="btn-delete-item" onclick="Cart.remove('${product.id}')" title="Delete Item">
                  <svg viewBox="0 0 24 24">
                    <path d="M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z"/>
                  </svg>
                </button>
              </div>
            </div>
          `;
        });
        cartListEl.innerHTML = html;
      }
    }

    // 2. Render inside Order Summary sidebar (Order Page Step 2)
    if (checkoutSummaryListEl) {
      const cart = this.get();
      const checkedItems = cart.filter(item => item.checked);
      
      // Let's check how many add-ons are selected
      const addons = {
        "blue-light": { name: "Blue-Light Filter Upgrade", price: 150000 },
        "anti-rad": { name: "Anti-Radiation Coating", price: 200000 },
        "hydrophobic": { name: "Hydrophobic Water Shield", price: 120000 },
        "warranty": { name: "Extended Damage Warranty", price: 180000 }
      };
      
      const selectedAddons = [];
      Object.keys(addons).forEach(key => {
        const checkbox = document.querySelector(`.checkbox-group input[value="${key}"]`);
        if (checkbox && checkbox.checked) {
          selectedAddons.push(addons[key]);
        }
      });

      if (checkedItems.length === 0 && selectedAddons.length === 0) {
        checkoutSummaryListEl.innerHTML = `<p style="font-size: 12px; color: var(--gray-color); text-align: center; padding: 20px 0;">No items selected for order.</p>`;
      } else {
        let html = '';
        
        // Render Products Group
        if (checkedItems.length > 0) {
          html += `<div class="summary-section-header">Products</div>`;
          checkedItems.forEach(item => {
            const product = PRODUCTS_DB[item.productId];
            if (!product) return;
            
            html += `
              <div class="summary-item-row">
                <div class="summary-item-thumb">
                  <img src="${imgPrefix}${product.image}" alt="${product.name}">
                </div>
                <div class="summary-item-info">
                  <h4 class="summary-item-name">${product.name}</h4>
                  <div class="summary-item-meta">${product.tag} | Qty: ${item.quantity}</div>
                </div>
                <div class="summary-item-price">Rp. ${(product.price * item.quantity).toLocaleString('id-ID')}</div>
              </div>
            `;
          });
        }
        
        // Render Add-on Services Group
        if (selectedAddons.length > 0) {
          html += `<div class="summary-section-header" style="margin-top: 16px;">Add-on Services</div>`;
          Object.keys(addons).forEach(key => {
            const checkbox = document.querySelector(`.checkbox-group input[value="${key}"]`);
            if (checkbox && checkbox.checked) {
              html += `
                <div class="summary-item-row" style="opacity: 0.95; border-left: 3px solid var(--accent-color); padding-left: 12px;">
                  <div class="summary-item-info">
                    <h4 class="summary-item-name">${addons[key].name}</h4>
                    <div class="summary-item-meta">Add-on Service</div>
                  </div>
                  <div class="summary-item-price">Rp. ${addons[key].price.toLocaleString('id-ID')}</div>
                </div>
              `;
            }
          });
        }
        
        checkoutSummaryListEl.innerHTML = html;
      }
      
      // Update price calculation lines in summary block
      const prices = this.computeTotals();
      
      const subtotalLabelEl = document.getElementById('summary-subtotal-label');
      const subtotalValEl = document.getElementById('summary-subtotal-val');
      const addonsRowEl = document.getElementById('summary-addons-row');
      const addonsValEl = document.getElementById('summary-addons-val');
      const serviceValEl = document.getElementById('summary-service-val');
      const totalValEl = document.getElementById('summary-total-val');
      
      if (subtotalLabelEl) subtotalLabelEl.innerHTML = `Products Subtotal (${prices.itemCount} Item)`;
      if (subtotalValEl) subtotalValEl.innerHTML = `Rp. ${prices.productSubtotal.toLocaleString('id-ID')}`;
      
      if (addonsRowEl && addonsValEl) {
        if (prices.addonsSubtotal > 0) {
          addonsRowEl.style.display = 'flex';
          addonsValEl.innerHTML = `Rp. ${prices.addonsSubtotal.toLocaleString('id-ID')}`;
        } else {
          addonsRowEl.style.display = 'none';
        }
      }
      
      if (serviceValEl) serviceValEl.innerHTML = `Rp. ${prices.serviceFee.toLocaleString('id-ID')}`;
      if (totalValEl) totalValEl.innerHTML = `Rp. ${prices.total.toLocaleString('id-ID')}`;
    }
  }
};

// 3. Initialize bindings for Product Card clicks
document.addEventListener('click', (e) => {
  const addCartBtn = e.target.closest('.btn-add-cart');
  if (addCartBtn) {
    e.preventDefault();
    const productId = addCartBtn.getAttribute('data-id');
    if (productId) {
      Cart.add(productId);
    }
  }
});

// Run immediate counter updates on DOM ready
document.addEventListener('DOMContentLoaded', () => {
  Cart.updateNavbarCounter();
  Cart.renderAll();
  
  // Dynamic recalculation when add-on checkboxes are toggled
  const addonCheckboxes = document.querySelectorAll('.checkbox-group input[type="checkbox"]');
  addonCheckboxes.forEach(cb => {
    cb.addEventListener('change', () => {
      Cart.renderAll();
    });
  });
});
