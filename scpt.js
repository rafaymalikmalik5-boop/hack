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
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });

        // Display Menu Items
        function displayMenuItems(menuItems) {
            menuGrid.innerHTML = '';
            
            menuItems.forEach(item => {
                const menuItem = document.createElement('div');
                menuItem.classList.add('menu-item');
                menuItem.setAttribute('data-category', item.category);
                
                menuItem.innerHTML = `
                    <div class="menu-item-img">
                        <img src="${item.image}" alt="${item.name}">
                    </div>
                    <div class="menu-item-content">
                        <div class="menu-item-header">
                            <h3 class="menu-item-title">${item.name}</h3>
                            <span class="menu-item-price">$${item.price}</span>
                        </div>
                        <p class="menu-item-desc">${item.description}</p>
                        <button class="menu-item-btn">Add to Order</button>
                    </div>
                `;
                
                menuGrid.appendChild(menuItem);
            });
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
            galleryImages.forEach(image => {
                const galleryItem = document.createElement('div');
                galleryItem.classList.add('gallery-item');
                
                galleryItem.innerHTML = `
                    <img src="${image}" alt="Restaurant dish">
                    <div class="gallery-overlay">
                        <i class="fas fa-search-plus"></i>
                    </div>
                `;
                
                galleryContainer.appendChild(galleryItem);
            });
        }

        // Form Validation
        reservationForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const message = document.getElementById('message').value;
            
            if (name && email && message) {
                // In a real application, you would send this data to a server
                alert('Thank you for your message! We will get back to you soon.');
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

        // Initialize the page
        document.addEventListener('DOMContentLoaded', () => {
            displayMenuItems(menuItems);
            displayGalleryImages();
        });