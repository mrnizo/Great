
        // بيانات المنتجات
        const products = [
            {
                id: 1,
                name: "أرز سوداني",
                description: "أرز سوداني عالي الجودة، مناسب لجميع الأطباق.",
                price: "45,000 ج.س",
                icon: "fas fa-utensils"
            },
            {
                id: 2,
                name: "زيت طهي",
                description: "زيت نباتي نقي للطهي والقلي.",
                price: "7,000 ج.س",
                icon: "fas fa-oil-can"
            },
            {
                id: 3,
                name: "سكر 10 كيلو",
                description: "سكر أبيض ناعم، مثبي للتحلية والمشروبات.",
                price: "33,000 ج.س",
                icon: "fas fa-cube"
            },
            {
                id: 4,
                name: "كرتونة شاي",
                description: "شاي سوداني أصلي، نكهة غنية ورائحة طيبة.",
                price: "20,000 ج.س",
                icon: "fas fa-coffee"
            },
            {
                id: 5,
                name: "صلصة باكة",
                description: "معجون طماطم طازج، مثالي للطبخ.",
                price: "16,000 ج.س",
                icon: "fas fa-apple-alt"
            },
            {
                id: 6,
                name: "صابون جلسرين",
                description: "صابون طبيعي للعناية بالبشرة.",
                price: "2,000 ج.س",
                icon: "fas fa-pump-soap"
            },
            {
                id: 7,
                name: "منظف أطباق",
                description: "منظف فعال لإزالة الشحوم والأوساخ.",
                price: "3,000 ج.س",
                icon: "fas fa-soap"
            },
            {
                id: 8,
                name: "معقم اليدين",
                description: "معقم لليدين، يحمي من الجراثيم.",
                price: "5,000 ج.س",
                icon: "fas fa-hand-sparkles"
            }
        ];

        // عناصر DOM
        const loginBtn = document.getElementById('loginBtn');
        const closeModal = document.getElementById('closeModal');
        const loginModal = document.getElementById('loginModal');
        const loginForm = document.getElementById('loginForm');
        const dashboard = document.getElementById('dashboard');
        const productsGrid = document.getElementById('productsGrid');
        const logoutBtn = document.getElementById('logoutBtn');

        // عرض المنتجات
        function displayProducts() {
            productsGrid.innerHTML = '';
            products.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                productCard.innerHTML = `
                    <div class="product-image">
                        <i class="${product.icon}"></i>
                    </div>
                    <div class="product-info">
                        <h3 class="product-title">${product.name}</h3>
                        <p class="product-description">${product.description}</p>
                        <div class="product-price">${product.price}</div>
                        <div class="product-actions">
                            <button class="add-to-cart">أضف إلى السلة</button>
                            <button class="view-details">تفاصيل</button>
                        </div>
                    </div>
                `;
                productsGrid.appendChild(productCard);
            });
        }

        // التحقق من حالة تسجيل الدخول
        function checkLoginStatus() {
            const isLoggedIn = localStorage.getItem('isLoggedIn');
            if (isLoggedIn === 'true') {
                dashboard.style.display = 'block';
                document.querySelector('.products-section').style.display = 'none';
                document.querySelector('.hero').style.display = 'none';
            } else {
                dashboard.style.display = 'none';
                document.querySelector('.products-section').style.display = 'block';
                document.querySelector('.hero').style.display = 'block';
            }
        }

        // فتح نافذة تسجيل الدخول
        loginBtn.addEventListener('click', () => {
            loginModal.style.display = 'flex';
        });

        // إغلاق نافذة تسجيل الدخول
        closeModal.addEventListener('click', () => {
            loginModal.style.display = 'none';
        });

        // إغلاق النافذة بالنقر خارجها
        window.addEventListener('click', (e) => {
            if (e.target === loginModal) {
                loginModal.style.display = 'none';
            }
        });

        // معالجة تسجيل الدخول
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            
            // محاكاة عملية تسجيل الدخول
            if (username === 'admin' && password === 'admin') {
                localStorage.setItem('isLoggedIn', 'true');
                loginModal.style.display = 'none';
                checkLoginStatus();
                alert('تم تسجيل الدخول بنجاح!');
            } else {
                alert('اسم المستخدم أو كلمة المرور غير صحيحة!');
            }
        });

        // تسجيل الخروج
        logoutBtn.addEventListener('click', () => {
            localStorage.setItem('isLoggedIn', 'false');
            checkLoginStatus();
            alert('تم تسجيل الخروج بنجاح!');
        });

        // التهيئة عند تحميل الصفحة
        document.addEventListener('DOMContentLoaded', () => {
            displayProducts();
            checkLoginStatus();
        });