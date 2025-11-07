   // Cart Data
        let cart = [];
        let cartTotal = 0;

        // Menu Data
        const menuItems = [
            {
                id: 1,
                name: "Bruschetta",
                category: "starters",
                price: 8.99,
                image: "img/menu item Bruschetta.avif",
                description: "Toasted bread topped with tomatoes, garlic, and fresh basil"
            },
            {
                id: 2,
                name: "Calamari",
                category: "starters",
                price: 12.99,
                image: "img/menu item Calamari.avif",
                description: "Crispy fried squid served with lemon aioli"
            },
            {
                id: 3,
                name: "Caprese Salad",
                category: "starters",
                price: 10.99,
                image: "img/menu  item Caprese Salad.webp",
                description: "Fresh mozzarella, tomatoes, and basil with balsamic glaze"
            },
            {
                id: 4,
                name: "Grilled Salmon",
                category: "mains",
                price: 24.99,
                image: "img/menu item Grilled Salmon.avif",
                description: "Atlantic salmon with lemon butter sauce and seasonal vegetables"
            },
            {
                id: 5,
                name: "Filet Mignon",
                category: "mains",
                price: 32.99,
                image: "img/menu item  Filet Mignon.avif",
                description: "8oz tenderloin with red wine reduction and mashed potatoes"
            },
            {
                id: 6,
                name: "Mushroom Risotto",
                category: "mains",
                price: 18.99,
                image: "img/menii item Mushroom Risotto.avif",
                description: "Creamy arborio rice with wild mushrooms and parmesan"
            },
            {
                id: 7,
                name: "Tiramisu",
                category: "desserts",
                price: 8.99,
                image: "img/menu item Tiramisu.avif",
                description: "Classic Italian dessert with coffee-soaked ladyfingers"
            },
            {
                id: 8,
                name: "Chocolate Lava Cake",
                category: "desserts",
                price: 9.99,
                image: "img/menu itemChocolate Lava Cake.avif",
                description: "Warm chocolate cake with a molten center and vanilla ice cream"
            },
            {
                id: 9,
                name: "Fresh Lemonade",
                category: "drinks",
                price: 4.99,
                image: "img/meni  itemFresh Lemonade.avif",
                description: "Freshly squeezed lemons with a hint of mint"
            },
            {
                id: 10,
                name: "Cocktail",
                category: "drinks",
                price: 12.99,
                image: "img/menu item juice.avif",
                description: "Handcrafted cocktails with premium spirits and fresh ingredients"
            }
        ];

        // Gallery Images
        const galleryImages = [
            "img/gallery image 1.avif",
            "img/gallery img 2.avif",
            "img/gallery img3.avif",
            "img/gallery image 4.avif",
            "img/gallery image 5.avif",
            "img/gallery image 6.avif",
            "img/gallery image 7.avif",
            "img/gallery image 8.avif"
        ];

        // DOM Elements
        const header = document.getElementById('header');
        const hamburger = document.querySelector('.hamburger');
        const navLinks = document.querySelector('.nav-links');
        const menuGrid = document.querySelector('.menu-grid');
        const filterBtns = document.querySelectorAll('.filter-btn');
        const galleryContainer = document.querySelector('.gallery-container');
        const reservationForm = document.getElementById('reservationForm');
        
        // Cart Elements
        const cartIcon = document.getElementById('cartIcon');
        const cartCount = document.getElementById('cartCount');
        const cartSidebar = document.getElementById('cartSidebar');
        const closeCart = document.getElementById('closeCart');
        const cartItems = document.getElementById('cartItems');
        const cartTotalElement = document.getElementById('cartTotal');
        const checkoutBtn = document.getElementById('checkoutBtn');
        const overlay = document.getElementById('overlay');
        const notification = document.getElementById('notification');
        const notificationText = document.getElementById('notificationText');

        // ===============================================
        // CAROUSEL FUNCTIONALITY
        // ===============================================
        let prev = document.querySelector('.carousel-nav.prev');
        let next = document.querySelector('.carousel-nav.next');
        let image = document.querySelector('.carousel-images');
        let items = document.querySelectorAll('.carousel-images .item');
        let contents = document.querySelectorAll('.carousel-content .item');
        
        let rotate = 0;
        let active = 0;
        let countItem = items.length;
        let rotateAdd = 360 / countItem;
        
        function nextSlider() {
            active = active + 1 > countItem - 1 ? 0 : active + 1;
            rotate = rotate + rotateAdd; 
            show();
        }
        
        function prevSlider() {
            active = active - 1 < 0 ? countItem - 1 : active - 1;
            rotate = rotate - rotateAdd; 
            show();     
        }
        
        function show() {
            image.style.setProperty("--rotate", rotate + 'deg');
            contents.forEach((content, key) => {
                if(key == active) {
                    content.classList.add('active');
                } else {
                    content.classList.remove('active');
                }
            });
        }
        
        // Initialize carousel navigation
        next.onclick = nextSlider;
        prev.onclick = prevSlider;
        
        // Auto-rotate carousel every 3 seconds
        const autoNext = setInterval(nextSlider, 3000);
        // ===============================================
        // END OF CAROUSEL FUNCTIONALITY
        // ===============================================

        // Sticky Header on Scroll
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });

        // Mobile Menu Toggle
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.innerHTML = navLinks.classList.contains('active') 
                ? '<i class="fas fa-times"></i>' 
                : '<i class="fas fa-bars"></i>';
        });

        // Close mobile menu when clicking on a link
        document.querySelectorAll('.nav-links a').forEach(link => {
            if (!link.classList.contains('cart-icon')) {
                link.addEventListener('click', () => {
                    navLinks.classList.remove('active');
                    hamburger.innerHTML = '<i class="fas fa-bars"></i>';
                });
            }
        });

        // Display Menu Items
        function displayMenuItems(menuItems) {
            menuGrid.innerHTML = '';
            
            menuItems.forEach((item, index) => {
                const menuItem = document.createElement('div');
                menuItem.classList.add('menu-item', 'animate-element', 'animate-fade-up');
                menuItem.setAttribute('data-category', item.category);
                
                menuItem.innerHTML = `
                    <div class="menu-item-img">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="menu-item-content">
                        <div class="menu-item-header">
                            <h3 class="menu-item-title">${item.name}</h3>
                            <span class="menu-item-price">$${item.price.toFixed(2)}</span>
                        </div>
                        <p class="menu-item-desc">${item.description}</p>
                        <button class="menu-item-btn" data-id="${item.id}">Add to Order</button>
                    </div>
                `;
                
                menuGrid.appendChild(menuItem);
            });
            
            // Add event listeners to Add to Order buttons
            document.querySelectorAll('.menu-item-btn').forEach(button => {
                button.addEventListener('click', (e) => {
                    const itemId = parseInt(e.target.getAttribute('data-id'));
                    addToCart(itemId);
                });
            });
            
            // Re-initialize animation observer for new menu items
            initAnimationObserver();
        }

        // Filter Menu Items
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                // Remove active class from all buttons
                filterBtns.forEach(button => button.classList.remove('active'));
                // Add active class to clicked button
                btn.classList.add('active');
                
                const filter = btn.getAttribute('data-filter');
                
                if (filter === 'all') {
                    displayMenuItems(menuItems);
                } else {
                    const filteredItems = menuItems.filter(item => item.category === filter);
                    displayMenuItems(filteredItems);
                }
            });
        });

        // Display Gallery Images
        function displayGalleryImages() {
            galleryImages.forEach((image, index) => {
                const galleryItem = document.createElement('div');
                galleryItem.classList.add('gallery-item', 'animate-element', 'animate-zoom');
                
                galleryItem.innerHTML = `
                    <img src="${image}" alt="Restaurant dish">
                    <div class="gallery-overlay">
                        <i class="fas fa-search-plus"></i>
                    </div>
                `;
                
                galleryContainer.appendChild(galleryItem);
            });
            
            // Re-initialize animation observer for new gallery items
            initAnimationObserver();
        }

        // Cart Functions
        function addToCart(itemId) {
            const item = menuItems.find(menuItem => menuItem.id === itemId);
            
            if (item) {
                // Check if item already exists in cart
                const existingItem = cart.find(cartItem => cartItem.id === itemId);
                
                if (existingItem) {
                    existingItem.quantity += 1;
                } else {
                    cart.push({
                        ...item,
                        quantity: 1
                    });
                }
                
                updateCart();
                showNotification(`${item.name} added to cart! 🎉`);
            }
        }

        function removeFromCart(itemId) {
            cart = cart.filter(item => item.id !== itemId);
            updateCart();
            showNotification('Item removed from cart!', 'error');
        }

        function updateQuantity(itemId, newQuantity) {
            if (newQuantity < 1) {
                removeFromCart(itemId);
                return;
            }
            
            const item = cart.find(item => item.id === itemId);
            if (item) {
                item.quantity = newQuantity;
                updateCart();
            }
        }

        function updateCart() {
            // Update cart count
            const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
            cartCount.textContent = totalItems;
            
            // Add pulse animation to cart count
            cartCount.classList.add('pulse');
            setTimeout(() => {
                cartCount.classList.remove('pulse');
            }, 300);
            
            // Update cart items display
            if (cart.length === 0) {
                cartItems.innerHTML = `
                    <div class="empty-cart">
                        <i class="fas fa-shopping-cart"></i>
                        <p>Your cart is empty</p>
                        <p>Add some delicious items!</p>
                    </div>
                `;
            } else {
                cartItems.innerHTML = '';
                cart.forEach(item => {
                    const cartItemElement = document.createElement('div');
                    cartItemElement.classList.add('cart-item');
                    cartItemElement.innerHTML = `
                        <div class="cart-item-img">
                            <img src="${item.image}" alt="${item.name}">
                        </div>
                        <div class="cart-item-details">
                            <div class="cart-item-name">${item.name}</div>
                            <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                            <div class="cart-item-quantity">
                                <button class="quantity-btn minus" data-id="${item.id}">-</button>
                                <input type="number" class="quantity-input" value="${item.quantity}" min="1" data-id="${item.id}">
                                <button class="quantity-btn plus" data-id="${item.id}">+</button>
                                <button class="remove-item" data-id="${item.id}">
                                    <i class="fas fa-trash"></i>
                                </button>
                            </div>
                        </div>
                    `;
                    cartItems.appendChild(cartItemElement);
                });
                
                // Add event listeners to quantity buttons
                document.querySelectorAll('.quantity-btn.minus').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const itemId = parseInt(e.target.getAttribute('data-id'));
                        const item = cart.find(item => item.id === itemId);
                        if (item) {
                            updateQuantity(itemId, item.quantity - 1);
                        }
                    });
                });
                
                document.querySelectorAll('.quantity-btn.plus').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const itemId = parseInt(e.target.getAttribute('data-id'));
                        const item = cart.find(item => item.id === itemId);
                        if (item) {
                            updateQuantity(itemId, item.quantity + 1);
                        }
                    });
                });
                
                document.querySelectorAll('.quantity-input').forEach(input => {
                    input.addEventListener('change', (e) => {
                        const itemId = parseInt(e.target.getAttribute('data-id'));
                        const newQuantity = parseInt(e.target.value);
                        if (!isNaN(newQuantity) && newQuantity > 0) {
                            updateQuantity(itemId, newQuantity);
                        }
                    });
                });
                
                document.querySelectorAll('.remove-item').forEach(btn => {
                    btn.addEventListener('click', (e) => {
                        const itemId = parseInt(e.target.closest('.remove-item').getAttribute('data-id'));
                        removeFromCart(itemId);
                    });
                });
            }
            
            // Update cart total
            cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
            cartTotalElement.textContent = `$${cartTotal.toFixed(2)}`;
        }

        // NOTIFICATION FUNCTION - FIXED
        function showNotification(message, type = 'success') {
            // Set message and type
            notificationText.textContent = message;
            
            // Reset classes and set new type
            notification.className = 'notification';
            notification.classList.add(type);
            
            // Show notification
            notification.classList.add('active');
            
            // Add bounce effect to cart icon
            cartIcon.classList.add('bounce');
            setTimeout(() => {
                cartIcon.classList.remove('bounce');
            }, 600);
            
            // Hide after 3 seconds
            setTimeout(() => {
                notification.classList.remove('active');
            }, 3000);
        }

        // Cart Sidebar Toggle
        cartIcon.addEventListener('click', () => {
            cartSidebar.classList.add('active');
            overlay.classList.add('active');
            document.body.style.overflow = 'hidden';
        });

        closeCart.addEventListener('click', () => {
            cartSidebar.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        });

        overlay.addEventListener('click', () => {
            cartSidebar.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        });

        // Checkout Button
        checkoutBtn.addEventListener('click', () => {
            if (cart.length === 0) {
                showNotification('Your cart is empty!', 'error');
                return;
            }
            
            showNotification('Order placed successfully! Thank you for your order.', 'success');
            cart = [];
            updateCart();
            cartSidebar.classList.remove('active');
            overlay.classList.remove('active');
            document.body.style.overflow = '';
        });

        // Form Validation
        reservationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            if (name && email && message) {
                // In a real application, you would send this data to a server
                showNotification('Thank you for your message! We will get back to you soon.', 'success');
                reservationForm.reset();
            } else {
                // Add error styling to empty fields
                const inputs = reservationForm.querySelectorAll('input, textarea');
                inputs.forEach(input => {
                    if (!input.value) {
                        input.style.borderColor = 'var(--primary)';
                        input.style.boxShadow = '0 0 0 3px rgba(230, 57, 70, 0.2)';
                        
                        // Remove error styling after 2 seconds
                        setTimeout(() => {
                            input.style.borderColor = '#ddd';
                            input.style.boxShadow = 'none';
                        }, 2000);
                    }
                });
            }
        });

        // Animation Observer
        function initAnimationObserver() {
            const animatedElements = document.querySelectorAll('.animate-element');
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animated');
                    } else {
                        // Remove the animated class when element is out of view
                        // This allows animation to trigger again when element comes back into view
                        entry.target.classList.remove('animated');
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '0px 0px -50px 0px'
            });

            animatedElements.forEach(element => {
                observer.observe(element);
            });
        }

        // Navigation click handler to trigger animations
        document.querySelectorAll('.nav-links a').forEach(link => {
            if (!link.classList.contains('cart-icon')) {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    const targetId = link.getAttribute('href');
                    const targetSection = document.querySelector(targetId);
                    
                    // Close mobile menu if open
                    navLinks.classList.remove('active');
                    hamburger.innerHTML = '<i class="fas fa-bars"></i>';
                    
                    // Scroll to section
                    window.scrollTo({
                        top: targetSection.offsetTop - 80,
                        behavior: 'smooth'
                    });
                    
                    // Trigger animations after a short delay
                    setTimeout(() => {
                        const elements = targetSection.querySelectorAll('.animate-element');
                        elements.forEach(element => {
                            element.classList.remove('animated');
                            // Small delay to ensure the element is in view
                            setTimeout(() => {
                                element.classList.add('animated');
                            }, 100);
                        });
                    }, 500);
                });
            }
        });

        // Initialize the page
        document.addEventListener('DOMContentLoaded', () => {
            displayMenuItems(menuItems);
            displayGalleryImages();
            
            // Initialize animation observer
            initAnimationObserver();
            
            // Animate elements on page load
            setTimeout(() => {
                const elements = document.querySelectorAll('.animate-element');
                elements.forEach(element => {
                    if (isElementInViewport(element)) {
                        element.classList.add('animated');
                    }
                });
            }, 500);
        });

        // Helper function to check if element is in viewport
        function isElementInViewport(el) {
            const rect = el.getBoundingClientRect();
            return (
                rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.8 &&
                rect.bottom >= 0
            );
        }