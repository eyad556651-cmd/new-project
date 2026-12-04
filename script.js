// قائمة المنتجات بأسعار السوق المصري (ج.م)
const products = [
  {
  id: 2,
  name: "MoYu Speedcube 3x3",
  brand: "MoYu",
  category: "3x3",
  price: 450,
  oldPrice: 550,
  image: "images/Speedcube_MoYu.jpg"
  },
  {
    id: 2,
    name: "MoYu Super RS3M V2 Ball-Core 3x3",
    brand: "MoYu",
    category: "3x3",
    price: 1150,
    oldPrice: 1350,
    image: "images/image1.png"
  },
  {
    id: 3,
    name: "QiYi Tornado V3 M Flagship 3x3",
    brand: "QiYi / X-Man",
    category: "3x3",
    price: 1650,
    oldPrice: 1900,
    image: "images/image3.png"
  },
  {
    id: 4,
    name: "GAN 251 M pro 2×2 Magnetic",
    brand: "GAN",
    category: "2x2",
    price: 1550,
    oldPrice: 2500,
    image: "images/image.png"
  },
  {
    id: 5,
    name: "MoYu AoSu WR M 4x4 Magnetic",
    brand: "MoYu",
    category: "2x2",
    price: 2100,
    oldPrice: 2400,
    image: "images/image5.png"
  },
  {
    id: 6,
    name: "GAN Megaminx MagLev",
    brand: "GAN",
    category: "special",
    price: 2850,
    oldPrice: 3100,
    image: "images/image4.png"
  },
  {
    id: 7,
    name: "MoYo RS3M 2020",
    brand: "MoYo",
    category: "3x3",
    price: 450,
    oldPrice: null,
    image: "images/image7.png"
  },
  {
    id: 8,
    name: "QiYi Lube (زيت تليين احترافي)",
    brand: "QiYi",
    category: "lube",
    price: 250,
    oldPrice: null,
    image: "images/image6.png"
  }
];

let cart = [];

// عرض المنتجات في الصفحة
function renderProducts(list) {
  const grid = document.getElementById("productsGrid");
  const countText = document.getElementById("productCountText");
  grid.innerHTML = "";
  countText.textContent = `عدد المنتجات: ${list.length}`;

  list.forEach(product => {
    const oldPriceHTML = product.oldPrice 
      ? `<span class="old-price">${product.oldPrice.toLocaleString()} ج.م</span>` 
      : "";

    grid.innerHTML += `
      <div class="product-card">
        <img src="${product.image}" alt="${product.name}" class="product-img" />
        <div class="product-info">
          <span class="brand-tag">${product.brand}</span>
          <h4 class="product-title">${product.name}</h4>
          <div class="price-box">
            <span class="current-price">${product.price.toLocaleString()} ج.م</span>
            ${oldPriceHTML}
          </div>
          <button class="add-btn" onclick="addToCart(${product.id})">+ أضف إلى السلة</button>
        </div>
      </div>
    `;
  });
}

// تصفية حسب القسم
function filterProducts(category, btnElement) {
  document.querySelectorAll(".cat-btn").forEach(btn => btn.classList.remove("active"));
  btnElement.classList.add("active");

  if (category === "all") {
    renderProducts(products);
  } else {
    const filtered = products.filter(p => p.category === category);
    renderProducts(filtered);
  }
}

// البحث الفوري
document.getElementById("searchInput").addEventListener("input", (e) => {
  const term = e.target.value.toLowerCase();
  const filtered = products.filter(p => 
    p.name.toLowerCase().includes(term) || p.brand.toLowerCase().includes(term)
  );
  renderProducts(filtered);
});

// إدارة السلة
function addToCart(id) {
  const item = products.find(p => p.id === id);
  cart.push(item);
  updateCartUI();
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

function updateCartUI() {
  document.getElementById("cartCount").textContent = cart.length;
  const cartItemsDiv = document.getElementById("cartItems");
  const cartTotalEl = document.getElementById("cartTotal");

  if (cart.length === 0) {
    cartItemsDiv.innerHTML = `<p class="empty-msg">سلة المشتريات فارغة حالياً.</p>`;
    cartTotalEl.textContent = "0 ج.م";
    return;
  }

  let total = 0;
  cartItemsDiv.innerHTML = "";
  cart.forEach((item, index) => {
    total += item.price;
    cartItemsDiv.innerHTML += `
      <div class="cart-item">
        <div>
          <strong>${item.name}</strong>
          <div style="color:#2ed573; font-size:0.9rem;">${item.price.toLocaleString()} ج.م</div>
        </div>
        <button onclick="removeFromCart(${index})" style="background:none;border:none;color:#ff4757;cursor:pointer;">حذف</button>
      </div>
    `;
  });

  cartTotalEl.textContent = `${total.toLocaleString()} ج.م`;
}

function toggleCart() {
  document.getElementById("cartDrawer").classList.toggle("open");
  document.getElementById("cartOverlay").classList.toggle("open");
}

function checkout() {
  if (cart.length === 0) {
    alert("السلة فارغة! أضف مكعبات أولاً.");
    return;
  }
  alert("شكراً لطلبك من Anas Cube Shop! تم تسجيل طلبك بنجاح.");
  cart = [];
  updateCartUI();
  toggleCart();
}

// تشغيل العرض عند فتح الصفحة
renderProducts(products);