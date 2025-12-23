// 商品数据（已删除华为平板和Python编程）
const products = [
    {
        id: 1,
        name: "iPhone 15 Pro",
        category: "electronics",
        price: 8999,
        image: "https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=300&h=300&fit=crop",
        description: "苹果最新旗舰手机",
        rating: 4.8,
        stock: 50
    },
    {
        id: 2,
        name: "联想笔记本电脑",
        category: "electronics",
        price: 5999,
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=300&fit=crop",
        description: "高性能商务笔记本",
        rating: 4.6,
        stock: 30
    },
    {
        id: 3,
        name: "Nike运动鞋",
        category: "clothing",
        price: 899,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w-300&h=300&fit=crop",
        description: "经典款式运动鞋",
        rating: 4.5,
        stock: 100
    },
    {
        id: 4,
        name: "《JavaScript高级编程》",
        category: "books",
        price: 89,
        image: "https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=300&h=300&fit=crop",
        description: "前端开发必读经典",
        rating: 4.9,
        stock: 200
    },
    {
        id: 5,
        name: "星巴克咖啡豆",
        category: "food",
        price: 128,
        image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300&h=300&fit=crop",
        description: "优质咖啡豆",
        rating: 4.6,
        stock: 150
    },
    {
        id: 6,
        name: "男士衬衫",
        category: "clothing",
        price: 199,
        image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=300&h=300&fit=crop",
        description: "商务休闲衬衫",
        rating: 4.4,
        stock: 200
    }
    
];

// 购物车数据
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', function() {
    // 显示学生信息
    console.log('简易购物商城 - 学号：25216950217');
   
    
    // 渲染商品
    if (document.getElementById('productGrid')) {
        renderProducts(products);
    }
    
    // 更新购物车数量
    updateCartCount();
    
    // 初始化轮播图
    initSlider();
});

// 渲染商品列表
function renderProducts(productsList) {
    const productGrid = document.getElementById('productGrid');
    if (!productGrid) return;
    
    // 检查是否有商品
    if (productsList.length === 0) {
        productGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px;">
                <h3>暂无商品</h3>
                <p>正在更新商品列表...</p>
            </div>
        `;
        return;
    }
    
    productGrid.innerHTML = productsList.map(product => `
        <div class="product-card" data-id="${product.id}" data-category="${product.category}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" 
                     onerror="this.src='https://via.placeholder.com/300x300/CCCCCC/666666?text=商品图片'">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-desc">${product.description}</p>
                <div class="product-rating">
                    ${'★'.repeat(Math.floor(product.rating))}${'☆'.repeat(5 - Math.floor(product.rating))}
                    <span>${product.rating}</span>
                </div>
                <div class="product-price">¥${product.price.toFixed(2)}</div>
                <div class="product-stock">库存: ${product.stock}件</div>
                <button class="add-to-cart" onclick="addToCart(${product.id})">
                    <i class="fas fa-cart-plus"></i> 加入购物车
                </button>
            </div>
        </div>
    `).join('');
}

// 添加商品到购物车
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) {
        showMessage('商品不存在');
        return;
    }
    
    // 检查库存
    if (product.stock <= 0) {
        showMessage('商品已售罄');
        return;
    }
    
    // 检查商品是否已在购物车
    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        // 检查是否超过库存
        if (existingItem.quantity >= product.stock) {
            showMessage(`库存不足，最多只能购买 ${product.stock} 件`);
            return;
        }
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    // 保存到本地存储
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // 更新购物车数量
    updateCartCount();
    
    // 显示成功提示
    showMessage(`已添加 ${product.name} 到购物车`);
    
    // 添加动画效果
    const button = event.target.closest('.add-to-cart');
    if (button) {
        button.classList.add('added');
        setTimeout(() => {
            button.classList.remove('added');
        }, 1000);
    }
}

// 更新购物车数量显示
function updateCartCount() {
    const cartCountElements = document.querySelectorAll('#cartCount, .cart-link span');
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
    
    cartCountElements.forEach(element => {
        element.textContent = totalItems;
        // 添加动画效果
        if (totalItems > parseInt(element.textContent || 0)) {
            element.classList.add('pulse');
            setTimeout(() => {
                element.classList.remove('pulse');
            }, 500);
        }
    });
}

// 渲染购物车页面
function renderCart() {
    const cartItemsContainer = document.getElementById('cartItems');
    const emptyCartContainer = document.getElementById('emptyCart');
    
    if (!cartItemsContainer) return;
    
    if (cart.length === 0) {
        if (emptyCartContainer) {
            emptyCartContainer.style.display = 'block';
        }
        cartItemsContainer.innerHTML = '';
    } else {
        if (emptyCartContainer) {
            emptyCartContainer.style.display = 'none';
        }
        
        cartItemsContainer.innerHTML = cart.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}" 
                         onerror="this.src='https://via.placeholder.com/100x100/CCCCCC/666666?text=商品图片'">
                </div>
                <div class="cart-item-details">
                    <h3 class="cart-item-title">${item.name}</h3>
                    <p class="cart-item-desc">${item.description}</p>
                    <div class="cart-item-price">¥${item.price.toFixed(2)}</div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn minus" onclick="updateQuantity(${item.id}, ${item.quantity - 1})">
                            <i class="fas fa-minus"></i>
                        </button>
                        <input type="number" class="quantity-input" value="${item.quantity}" 
                               min="1" max="${item.stock}" 
                               onchange="updateQuantity(${item.id}, parseInt(this.value))">
                        <button class="quantity-btn plus" onclick="updateQuantity(${item.id}, ${item.quantity + 1})">
                            <i class="fas fa-plus"></i>
                        </button>
                        <button class="remove-item" onclick="removeFromCart(${item.id})">
                            <i class="fas fa-trash"></i> 删除
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
        
        updateCartSummary();
    }
}

// 更新商品数量
function updateQuantity(productId, newQuantity) {
    const itemIndex = cart.findIndex(item => item.id === productId);
    
    if (itemIndex !== -1) {
        const product = products.find(p => p.id === productId);
        
        // 检查库存限制
        if (newQuantity > product.stock) {
            showMessage(`库存不足，最多只能购买 ${product.stock} 件`);
            return;
        }
        
        if (newQuantity < 1) {
            removeFromCart(productId);
        } else {
            cart[itemIndex].quantity = newQuantity;
            localStorage.setItem('cart', JSON.stringify(cart));
            renderCart();
            updateCartCount();
        }
    }
}

// 从购物车移除商品
function removeFromCart(productId) {
    if (confirm('确定要从购物车移除该商品吗？')) {
        cart = cart.filter(item => item.id !== productId);
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
        updateCartCount();
        showMessage('商品已从购物车移除');
    }
}

// 更新购物车摘要
function updateCartSummary() {
    const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const shipping = subtotal > 99 ? 0 : 10; // 满99包邮
    const total = subtotal + shipping;
    
    document.getElementById('totalQuantity').textContent = totalQuantity;
    document.getElementById('subtotal').textContent = `¥${subtotal.toFixed(2)}`;
    document.getElementById('shipping').textContent = shipping > 0 ? `¥${shipping.toFixed(2)}` : '免费';
    document.getElementById('totalAmount').textContent = `¥${total.toFixed(2)}`;
    
    // 显示包邮提示
    if (shipping > 0) {
        const needForFree = 99 - subtotal;
        if (needForFree > 0) {
            const shippingInfo = document.getElementById('shippingInfo');
            if (!shippingInfo) {
                const summaryDetails = document.querySelector('.summary-details');
                const info = document.createElement('div');
                info.id = 'shippingInfo';
                info.className = 'shipping-info';
                info.innerHTML = `<small>再购¥${needForFree.toFixed(2)}可享包邮</small>`;
                summaryDetails.appendChild(info);
            }
        }
    }
}

// 清空购物车
function clearCart() {
    if (cart.length === 0) {
        showMessage('购物车已经是空的');
        return;
    }
    
    if (confirm('确定要清空购物车吗？')) {
        cart = [];
        localStorage.removeItem('cart');
        renderCart();
        updateCartCount();
        showMessage('购物车已清空');
    }
}

// 结算
function checkout() {
    if (cart.length === 0) {
        showMessage('购物车是空的，无法结算');
        return;
    }
    
    // 检查库存
    for (const item of cart) {
        const product = products.find(p => p.id === item.id);
        if (!product || item.quantity > product.stock) {
            showMessage(`${item.name} 库存不足，请调整数量`);
            return;
        }
    }
    
    if (confirm('确定要结算吗？')) {
        const total = document.getElementById('totalAmount').textContent;
        alert(`订单提交成功！\n订单金额：${total}\n\n（注：此为演示功能，实际需要后端支持）`);
        
        // 模拟扣除库存
        cart.forEach(item => {
            const productIndex = products.findIndex(p => p.id === item.id);
            if (productIndex !== -1) {
                products[productIndex].stock -= item.quantity;
            }
        });
        
        // 清空购物车
        cart = [];
        localStorage.removeItem('cart');
        renderCart();
        updateCartCount();
        
        // 重新渲染商品列表以更新库存显示
        if (document.getElementById('productGrid')) {
            renderProducts(products);
        }
    }
}

// 搜索商品
function searchProducts() {
    const searchInput = document.getElementById('searchInput');
    const keyword = searchInput.value.trim().toLowerCase();
    
    if (!keyword) {
        renderProducts(products);
        showMessage('已显示所有商品');
        return;
    }
    
    const filtered = products.filter(product => 
        product.name.toLowerCase().includes(keyword) ||
        product.description.toLowerCase().includes(keyword) ||
        product.category.toLowerCase().includes(keyword)
    );
    
    renderProducts(filtered);
    
    if (filtered.length === 0) {
        document.getElementById('productGrid').innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 40px;">
                <h3>未找到相关商品</h3>
                <p>请尝试其他关键词："电子产品"、"服装"、"书籍"、"食品"</p>
                <button onclick="searchInput.value=''; searchProducts();" class="btn">
                    显示所有商品
                </button>
            </div>
        `;
        showMessage(`未找到包含"${keyword}"的商品`);
    } else {
        showMessage(`找到 ${filtered.length} 个相关商品`);
    }
}

// 按分类筛选
function filterCategory(category) {
    const categoryNames = {
        electronics: '电子产品',
        clothing: '服装服饰',
        books: '图书音像',
        food: '食品饮料'
    };
    
    const filtered = products.filter(product => product.category === category);
    renderProducts(filtered);
    showMessage(`显示分类：${categoryNames[category]}`);
    
    // 高亮当前分类
    document.querySelectorAll('.category-card').forEach(card => {
        card.classList.remove('active');
        if (card.getAttribute('onclick').includes(category)) {
            card.classList.add('active');
        }
    });
}

// 排序商品
function sortProducts() {
    const sortSelect = document.getElementById('sortSelect');
    const value = sortSelect.value;
    
    let sortedProducts = [...products];
    
    switch (value) {
        case 'price-asc':
            sortedProducts.sort((a, b) => a.price - b.price);
            showMessage('按价格从低到高排序');
            break;
        case 'price-desc':
            sortedProducts.sort((a, b) => b.price - a.price);
            showMessage('按价格从高到低排序');
            break;
        case 'rating':
            sortedProducts.sort((a, b) => b.rating - a.rating);
            showMessage('按评分排序');
            break;
        default:
            sortedProducts.sort((a, b) => a.id - b.id);
            showMessage('按默认排序');
    }
    
    renderProducts(sortedProducts);
}

// 轮播图功能
let currentSlide = 0;
let slideInterval;

function initSlider() {
    const slides = document.querySelectorAll('.slide');
    if (slides.length === 0) return;
    
    // 显示第一张
    slides[0].classList.add('active');
    
    // 自动轮播
    slideInterval = setInterval(() => {
        nextSlide();
    }, 5000);
}

function nextSlide() {
    const slides = document.querySelectorAll('.slide');
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide + 1) % slides.length;
    slides[currentSlide].classList.add('active');
}

function prevSlide() {
    const slides = document.querySelectorAll('.slide');
    slides[currentSlide].classList.remove('active');
    currentSlide = (currentSlide - 1 + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
}

// 显示消息提示
function showMessage(message, type = 'success') {
    // 移除现有消息
    const existingMsg = document.querySelector('.message-toast');
    if (existingMsg) existingMsg.remove();
    
    // 创建消息元素
    const messageDiv = document.createElement('div');
    messageDiv.className = `message-toast ${type}`;
    messageDiv.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#27ae60' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        padding: 15px 20px;
        border-radius: 4px;
        z-index: 1000;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        animation: slideIn 0.3s ease;
    `;
    messageDiv.textContent = message;
    
    document.body.appendChild(messageDiv);
    
    // 3秒后移除
    setTimeout(() => {
        messageDiv.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            messageDiv.remove();
        }, 300);
    }, 3000);
}

// 模态框功能
function showLogin() {
    document.getElementById('loginModal').style.display = 'block';
}

function showRegister() {
    document.getElementById('loginModal').style.display = 'none';
    document.getElementById('registerModal').style.display = 'block';
}

function closeModal() {
    document.getElementById('loginModal').style.display = 'none';
    document.getElementById('registerModal').style.display = 'none';
}

// 表单提交
document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = this.querySelector('input[type="email"]').value;
            const password = this.querySelector('input[type="password"]').value;
            
            if (email && password) {
                showMessage('登录成功（演示功能）');
                closeModal();
                
                // 模拟用户登录状态
                localStorage.setItem('userLoggedIn', 'true');
                localStorage.setItem('userEmail', email);
                
                // 更新导航栏
                const navLinks = document.querySelector('.nav-links');
                if (navLinks) {
                    navLinks.innerHTML = `
                        <a href="index.html" class="active"><i class="fas fa-home"></i> 首页</a>
                        <a href="#categories"><i class="fas fa-th"></i> 分类</a>
                        <a href="cart.html" class="cart-link">
                            <i class="fas fa-shopping-cart"></i>
                            购物车 <span id="cartCount">0</span>
                        </a>
                        <span class="user-welcome">欢迎，${email.split('@')[0]}</span>
                        <button class="btn-logout" onclick="logout()">
                            <i class="fas fa-sign-out-alt"></i> 退出
                        </button>
                    `;
                }
            }
        });
    }
    
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = this.querySelector('input[type="text"]').value;
            const email = this.querySelector('input[type="email"]').value;
            const password = this.querySelectorAll('input[type="password"]')[0].value;
            const confirmPassword = this.querySelectorAll('input[type="password"]')[1].value;
            
            if (!username || !email || !password || !confirmPassword) {
                showMessage('请填写所有字段', 'error');
                return;
            }
            
            if (password !== confirmPassword) {
                showMessage('两次输入的密码不一致', 'error');
                return;
            }
            
            if (password.length < 6) {
                showMessage('密码长度至少6位', 'error');
                return;
            }
            
            showMessage('注册成功，请登录', 'success');
            showLogin();
        });
    }
    
    // 检查登录状态
    checkLoginStatus();
    
    // 点击模态框外部关闭
    window.onclick = function(event) {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (event.target == modal) {
                modal.style.display = 'none';
            }
        });
    }
});

// 检查登录状态
function checkLoginStatus() {
    const isLoggedIn = localStorage.getItem('userLoggedIn');
    const userEmail = localStorage.getItem('userEmail');
    
    if (isLoggedIn && userEmail) {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks) {
            navLinks.innerHTML = `
                <a href="index.html" class="active"><i class="fas fa-home"></i> 首页</a>
                <a href="#categories"><i class="fas fa-th"></i> 分类</a>
                <a href="cart.html" class="cart-link">
                    <i class="fas fa-shopping-cart"></i>
                    购物车 <span id="cartCount">0</span>
                </a>
                <span class="user-welcome">欢迎，${userEmail.split('@')[0]}</span>
                <button class="btn-logout" onclick="logout()">
                    <i class="fas fa-sign-out-alt"></i> 退出
                </button>
            `;
        }
    }
}

// 用户退出
function logout() {
    if (confirm('确定要退出登录吗？')) {
        localStorage.removeItem('userLoggedIn');
        localStorage.removeItem('userEmail');
        showMessage('已退出登录');
        window.location.reload();
    }
}

// 商品详情跳转（可选功能）
function navigateToProductDetail(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        alert(`商品详情：\n\n商品名称：${product.name}\n价格：¥${product.price}\n描述：${product.description}\n评分：${product.rating}\n库存：${product.stock}件`);
    }
}

// 添加CSS动画
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
    
    .pulse {
        animation: pulse 0.5s ease;
    }
    
    @keyframes pulse {
        0% { transform: scale(1); }
        50% { transform: scale(1.2); }
        100% { transform: scale(1); }
    }
    
    .added {
        background-color: #27ae60 !important;
        animation: added 0.5s ease;
    }
    
    @keyframes added {
        0% { transform: scale(1); }
        50% { transform: scale(0.9); }
        100% { transform: scale(1); }
    }
    
    .category-card.active {
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        transform: translateY(-5px);
    }
    
    .user-welcome {
        padding: 8px 15px;
        background: #f5f5f5;
        border-radius: 4px;
        font-size: 14px;
    }
    
    .btn-logout {
        background: #95a5a6;
        color: white;
        border: none;
        padding: 8px 15px;
        border-radius: 4px;
        cursor: pointer;
    }
    
    .btn-logout:hover {
        background: #7f8c8d;
    }
    
    .shipping-info {
        color: #e74c3c;
        font-size: 12px;
        text-align: center;
        margin-top: 10px;
    }
`;
document.head.appendChild(style);