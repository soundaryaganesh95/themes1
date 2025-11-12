document.addEventListener('DOMContentLoaded', () => {
    const heroSection = document.querySelector('.hero-section');
    const badge = document.querySelector('.premium-templates-badge');
    const mockups = document.querySelectorAll('.website-mockup');

    const observerOptions = {
        root: null, // viewport
        rootMargin: '0px',
        threshold: 0.1 // Trigger when 10% of the section is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Add animation classes when the section is in view
                badge.classList.add('animated');
                mockups.forEach(mockup => mockup.classList.add('animated'));
                // If you want the animation to run only once, uncomment next line:
                // observer.unobserve(entry.target);
            } else {
                // Remove animation classes when out of view (optional, for repeating animations)
                badge.classList.remove('animated');
                mockups.forEach(mockup => mockup.classList.remove('animated'));
            }
        });
    }, observerOptions);

    if (heroSection) {
        observer.observe(heroSection);
    }
});
document.addEventListener('DOMContentLoaded', () => {
    const categoryCards = document.querySelectorAll('.category-card');

    categoryCards.forEach(card => {
        card.addEventListener('click', (event) => {
            event.preventDefault(); // Prevent default link behavior if you're just toggling active state

            // Remove 'active' class from all other cards
            categoryCards.forEach(otherCard => {
                otherCard.classList.remove('active');
            });

            // Add 'active' class to the clicked card
            card.classList.add('active');

            // Optional: If you want to actually navigate, do it here:
            // window.location.href = card.href;
        });
    });
});
document.addEventListener('DOMContentLoaded', () => {
    const cartButtons = document.querySelectorAll('.add-to-cart-btn');
    const modal = document.getElementById('cart-modal');
    const keepBrowsingBtn = document.querySelector('.keep-browsing-btn');
    
    // Modal Content Elements
    const modalItemPrice = document.getElementById('modal-item-price');
    const modalItemImage = document.getElementById('modal-item-image');

    // Function to show the modal
    function showModal(itemName, itemPrice) {
        // Find the main image for the clicked card (simple method)
        const clickedCard = event.target.closest('.theme-card');
        const itemImageSrc = clickedCard ? clickedCard.querySelector('.card-main-image').src : '';
        
        // Update modal content
        modalItemPrice.textContent = itemPrice;
        modalItemImage.src = itemImageSrc;
        modalItemImage.alt = itemName;

        // Display the modal
        modal.classList.remove('hidden');
    }

    // Function to hide the modal
    function hideModal() {
        modal.classList.add('hidden');
    }

    // 1. Add click listeners to all Cart Buttons
    cartButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const itemName = button.getAttribute('data-item-name');
            const itemPrice = button.getAttribute('data-item-price');
            showModal(itemName, itemPrice);
        });
    });

    // 2. Add click listeners to close the modal
    // Close on "Keep Browsing" button click
    keepBrowsingBtn.addEventListener('click', hideModal);

    // Close on overlay click (if clicked outside the modal content)
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            hideModal();
        }
    });
});

/* * NOTE on Checkout Page:
* The 'Go to Checkout' button is already set up in the HTML as a link:
* <a href="/checkout" class="modal-btn go-to-checkout-btn">Go to Checkout</a>
* You must ensure your server/website has a page mapped to the path '/checkout'
* (or whatever URL the cart icon in your top navbar uses).
*/
document.addEventListener('DOMContentLoaded', () => {
    // --- Common Variables ---
    const cartButtons = document.querySelectorAll('.add-to-cart-btn');
    const modal = document.getElementById('cart-modal');
    const keepBrowsingBtn = document.querySelector('.keep-browsing-btn');
    const categoryCards = document.querySelectorAll('.category-card');
    
    // Modal Content Elements
    const modalItemPrice = document.getElementById('modal-item-price');
    const modalItemImage = document.getElementById('modal-item-image');

    // --- Modal Functions ---
    function hideModal() {
        modal.classList.add('hidden');
    }

    function showModal(event, itemName, itemPrice) {
        const clickedCard = event.target.closest('.theme-card');
        const itemImageSrc = clickedCard ? clickedCard.querySelector('.card-main-image').src : '';
        
        modalItemPrice.textContent = itemPrice;
        modalItemImage.src = itemImageSrc;
        modalItemImage.alt = itemName;

        modal.classList.remove('hidden');
    }

    // --- Modal Event Listeners ---
    cartButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const itemName = button.getAttribute('data-item-name');
            const itemPrice = button.getAttribute('data-item-price');
            showModal(event, itemName, itemPrice);
        });
    });

    // Action: Keep Browsing -> Hide Modal & Stay on Current Page
    keepBrowsingBtn.addEventListener('click', () => {
        hideModal();
        // window.location.href = '/'; // <--- REMOVE THIS LINE
        // By removing the above line, it stays on the current page
    });

    // Close modal on overlay click
    modal.addEventListener('click', (event) => {
        if (event.target === modal) {
            hideModal();
        }
    });

    // --- Category Card Click/Active Logic (Click-to-Stay-Active) ---
    categoryCards.forEach(card => {
        card.addEventListener('click', (event) => {
            event.preventDefault(); 
            categoryCards.forEach(otherCard => {
                otherCard.classList.remove('active');
            });
            card.classList.add('active');
        });
        card.addEventListener('mouseenter', () => card.classList.add('hover'));
        card.addEventListener('mouseleave', () => card.classList.remove('hover'));
    });


    // --- Hero Section Animation Trigger (on scroll) ---
    const heroSection = document.querySelector('.hero-section');
    const badge = document.querySelector('.premium-templates-badge');
    const mockups = document.querySelectorAll('.website-mockup');

    const observerOptions = {
        root: null, 
        rootMargin: '0px',
        threshold: 0.1 
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                badge.classList.add('animated');
                mockups.forEach(mockup => mockup.classList.add('animated'));
            } else {
                badge.classList.remove('animated');
                mockups.forEach(mockup => mockup.classList.remove('animated'));
            }
        });
    }, observerOptions);

    if (heroSection) {
        observer.observe(heroSection);
    }


    // --- BEST SELLERS TAB SWITCHING LOGIC ---
    const tabButtons = document.querySelectorAll('.tab-button');
    const tabContents = document.querySelectorAll('.tab-content');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.dataset.tab; // Get data-tab attribute

            // Remove active from all buttons and content
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Add active to clicked button and its corresponding content
            button.classList.add('active');
            document.getElementById(targetTab + '-content').classList.add('active');
        });
    });

    // Initialize: Show the first tab content by default if not already set
    // This assumes 'this-week' is the default active tab from HTML
    if (document.querySelector('.tab-button.active') && !document.querySelector('.tab-content.active')) {
        const initialTab = document.querySelector('.tab-button.active').dataset.tab;
        document.getElementById(initialTab + '-content').classList.add('active');
    }
});
document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const modal = document.getElementById('cartModal');
    const closeBtn = document.querySelector('.close-btn');
    const keepBrowsingBtn = document.getElementById('keepBrowsingBtn');
    const checkoutBtn = document.getElementById('checkoutBtn');
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    const cartCountElement = document.querySelector('.cart-count');
    const modalProductName = document.getElementById('modalProductName');
    const modalProductPrice = document.getElementById('modalProductPrice');
    
    // Function to show the modal
    function showModal() {
        modal.style.display = 'flex'; // Use flex to center the content
    }

    // Function to hide the modal
    function hideModal() {
        modal.style.display = 'none';
    }

    // --- Core Logic: Add to Cart ---
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            // Get the parent card element to access product data attributes
            const card = event.target.closest('.product-card');
            const title = card.getAttribute('data-product-title');
            const price = card.getAttribute('data-price');
            
            // 1. Update modal content with product details
            modalProductName.textContent = title;
            modalProductPrice.textContent = price;
            
            // 2. Show the confirmation modal
            showModal();
            
            // 3. Update the cart count (simulating adding an item)
            let currentCount = parseInt(cartCountElement.textContent);
            cartCountElement.textContent = currentCount + 1;

            console.log(`Added: ${title} (${price}). Cart Count: ${currentCount + 1}`);
        });
    });

    // --- Modal Closing Actions ---

    // Click on the 'X' button
    closeBtn.addEventListener('click', hideModal);

    // Click anywhere outside the modal content
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            hideModal();
        }
    });

    // --- Modal Navigation Actions ---
    
    // 1. Keep Browsing: Close the modal and stay on the same page
    keepBrowsingBtn.addEventListener('click', () => {
        hideModal();
        console.log('Action: Keep Browsing clicked. Modal closed, staying on the same page.');
        // No action needed for loading the same page (it's already loaded)
    });

    // 2. Go to Checkout: Close the modal and simulate opening the checkout page
    checkoutBtn.addEventListener('click', () => {
        hideModal();
        // **Simulation:** In a real application, you would change the URL:
        // window.location.href = '/checkout-page.html'; 
        console.log('Action: Go to Checkout clicked. Simulating navigation to checkout page (represented by the top-right cart icon).');
        
        // Optional: You could highlight the cart icon here if you had more complex JS
    });
});
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('cart-modal');
    // Select the button by its class name
    const keepBrowsingBtn = document.querySelector('.keep-browsing-btn'); 
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    const modalPrice = document.getElementById('modal-item-price');
    const modalThumbnail = document.getElementById('modal-item-image');
    
    // Function to show the modal and update its content
    function showModal(price, thumbnailSrc) {
        modalPrice.textContent = price;
        // NOTE: In a real app, you must dynamically get the image src of the item
        modalThumbnail.src = thumbnailSrc || 'path/to/default/image.jpg'; 
        
        // Remove the 'hidden' class to show the modal
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; 
    }

    // Function to hide the modal
    function hideModal() {
        // Add the 'hidden' class to hide the modal
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto'; 
    }
    
    // Ensure modal starts hidden if you are using 'display: none' in the CSS/HTML
    modal.classList.add('hidden'); 

    // A. Show modal when an "Add to Cart" button is clicked
    addToCartBtns.forEach(button => {
        button.addEventListener('click', function(event) {
            event.preventDefault(); 
            
            // Get data from the clicked card's data attributes
            const price = button.getAttribute('data-item-price');
            // This is a placeholder path for the image that will appear in the modal
            const thumbnailSrc = 'path/to/your/emergency-template-thumb.jpg'; 
            
            // 1. (Real Logic): Add item to the shopping cart object
            console.log(`Item ${button.getAttribute('data-item-name')} added.`);

            // 2. Show the modal
            showModal(price, thumbnailSrc);
        });
    });

    // B. "Keep Browsing": simply dismisses the modal (stays on the same page)
    keepBrowsingBtn.addEventListener('click', function() {
        hideModal();
    });
    document.addEventListener('DOMContentLoaded', function() {
        const modal = document.getElementById('cart-modal');
        const keepBrowsingBtn = document.querySelector('.keep-browsing-btn'); 
        const addToCartBtns = document.querySelectorAll('.add-to-cart-btn'); // Selects all "Add to Cart" buttons
        const modalPrice = document.getElementById('modal-item-price');
        const modalThumbnail = document.getElementById('modal-item-image');
        const goToCheckOutBtn = document.querySelector('.go-to-checkout-btn');
    
        // Ensure modal exists before trying to interact
        if (!modal) {
            console.error("Cart modal element not found!");
            return; 
        }
    
        // Function to show the modal with dynamic content
        function showModal(price, thumbnailSrc) {
            if (modalPrice) modalPrice.textContent = price || '$19'; // Fallback price
            
            // Set the image source dynamically
            if (modalThumbnail && thumbnailSrc) {
                modalThumbnail.src = thumbnailSrc; 
            } else if (modalThumbnail) {
                // Fallback for modal image if a specific image isn't found
                modalThumbnail.src = 'https://via.placeholder.com/90x90?text=Item'; 
            }
            
            modal.classList.remove('hidden'); // Show the modal
            document.body.style.overflow = 'hidden'; // Prevent scrolling background
        }
    
        // Function to hide the modal
        function hideModal() {
            modal.classList.add('hidden'); // Hide the modal
            document.body.style.overflow = 'auto'; // Re-enable scrolling
        }
    
        // Event listener for all "Add to Cart" buttons
        addToCartBtns.forEach(button => {
            button.addEventListener('click', function(event) {
                event.preventDefault(); // Prevent default button behavior (e.g., form submission)
                
                // Find the parent card of the button that was clicked
                const themeCard = button.closest('.theme-card'); 
                
                // Find the main image element within that specific card
                const mainImageElement = themeCard ? themeCard.querySelector('.card-main-image') : null;
                
                // Get the price and the image path from the data attributes/elements
                const price = button.getAttribute('data-item-price');
                const imagePath = mainImageElement ? mainImageElement.src : ''; // Get the actual image src
                
                // Call showModal with the dynamic price and image path
                showModal(price, imagePath);
            });
        });
    
        // Event listener for "Keep Browsing" button
        if (keepBrowsingBtn) {
            keepBrowsingBtn.addEventListener('click', hideModal);
        }
    
        // Event listener for "Go to Checkout" button
        if (goToCheckOutBtn) {
            goToCheckOutBtn.addEventListener('click', function(event) {
                // The href="/checkout" will handle the navigation directly
                // If you need more complex logic, you could do it here:
                // event.preventDefault();
                // window.location.href = '/your-actual-checkout-page'; 
            });
        }
    
        // Close modal if overlay is clicked
        modal.addEventListener('click', function(event) {
            if (event.target === modal) { // Only close if the background overlay is clicked
                hideModal();
            }
        });
    
        // Close modal if ESC key is pressed
        document.addEventListener('keydown', function(event) {
            if (event.key === "Escape" && !modal.classList.contains('hidden')) {
                hideModal();
            }
        });
    });

    // C. Hide modal if the user clicks the overlay background
    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            hideModal();
        }
    });

    // D. Hide modal if the ESC key is pressed
    document.addEventListener('keydown', function(event) {
        if (event.key === "Escape" && !modal.classList.contains('hidden')) {
            hideModal();
        }
    });
});
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('cart-modal');
    const keepBrowsingBtn = document.querySelector('.keep-browsing-btn'); 
    const addToCartBtns = document.querySelectorAll('.add-to-cart-btn');
    const modalPrice = document.getElementById('modal-item-price');
    const modalThumbnail = document.getElementById('modal-item-image');
    
    if (!modal) return; 

    function showModal(price, thumbnailSrc) {
        if (modalPrice) modalPrice.textContent = price || '$19';
        
        // CRITICAL FIX: Set the image source dynamically
        if (modalThumbnail) modalThumbnail.src = thumbnailSrc; 
        
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; 
    }

    function hideModal() {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto'; 
    }

    // A. Add event listener to ALL "Add to Cart" buttons
    addToCartBtns.forEach(button => {
        button.addEventListener('click', function(event) {
            event.preventDefault(); 
            
            // 1. Find the parent card of the button that was clicked
            const themeCard = button.closest('.theme-card'); 
            
            // 2. Find the main image element within that specific card
            const mainImageElement = themeCard ? themeCard.querySelector('.card-main-image') : null;
            
            // 3. Get the price and the image path
            const price = button.getAttribute('data-item-price');
            const imagePath = mainImageElement ? mainImageElement.src : 'path/to/default/image.jpg';
            
            // 4. Call showModal with the dynamic image path
            showModal(price, imagePath);
        });
    });

    if (keepBrowsingBtn) {
        keepBrowsingBtn.addEventListener('click', hideModal);
    }

    modal.addEventListener('click', function(event) {
        if (event.target === modal) {
            hideModal();
        }
    });

    document.addEventListener('keydown', function(event) {
        if (event.key === "Escape" && !modal.classList.contains('hidden')) {
            hideModal();
        }
    });
});
document.addEventListener('DOMContentLoaded', () => {
    // Get DOM elements
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    const cartCountElement = document.getElementById('cart-count');
    const cartModal = document.getElementById('cartModal');
    const closeModalBtn = document.getElementById('closeModal');
    const keepBrowsingBtn = document.getElementById('keepBrowsingBtn');
    const checkoutBtn = document.getElementById('checkoutBtn');

    // Modal product details elements
    const modalProductName = document.querySelector('.modal-product-details p:nth-child(1)'); // Assuming first p is product name
    const modalProductPrice = document.getElementById('modal-product-price');
    const modalProductImage = document.getElementById('modal-product-image');

    let cartItemCount = 0; // Initialize cart count

    // Function to update cart count in the navbar
    function updateCartCount() {
        cartItemCount++;
        cartCountElement.textContent = cartItemCount;
        // Optional: Add a subtle animation to the cart count
        cartCountElement.classList.add('animate-cart-count');
        setTimeout(() => {
            cartCountElement.classList.remove('animate-cart-count');
        }, 300);
    }

    // Function to show the modal
    function showModal(productName, productPrice, productImage) {
        // Update modal content with product details
        modalProductName.textContent = productName;
        modalProductPrice.textContent = `$${productPrice}`;
        modalProductImage.src = productImage;

        cartModal.style.display = 'flex'; // Use flex to center
    }

    // Function to hide the modal
    function hideModal() {
        cartModal.style.display = 'none';
    }

    // Event listener for all "Add to Cart" buttons
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const productName = event.currentTarget.dataset.productName;
            const productPrice = event.currentTarget.dataset.productPrice;
            const productImage = event.currentTarget.dataset.productImage;

            updateCartCount(); // Increment cart count
            showModal(productName, productPrice, productImage); // Show modal with product data
        });
    });

    // Event listener for closing the modal (X button)
    closeModalBtn.addEventListener('click', hideModal);

    // Event listener for "Keep Browsing" button
    keepBrowsingBtn.addEventListener('click', () => {
        hideModal();
        // The page naturally remains the same
        console.log("User chose to keep browsing.");
    });

    // Event listener for "Go to Checkout" button
    checkoutBtn.addEventListener('click', () => {
        alert("Redirecting to the checkout page!"); // Simulate navigation
        hideModal(); // Hide modal before navigating
        // In a real application, you would do:
        // window.location.href = '/checkout'; // Or your actual checkout URL
    });

    // Close modal if user clicks outside of it
    window.addEventListener('click', (event) => {
        if (event.target === cartModal) {
            hideModal();
        }
    });

    // Optional: Add CSS for the cart count animation (put this in styles.css)
    const styleSheet = document.styleSheets[0];
    styleSheet.insertRule(`
        @keyframes pulse {
            0% { transform: scale(1); }
            50% { transform: scale(1.1); }
            100% { transform: scale(1); }
        }
    `, styleSheet.cssRules.length);
    styleSheet.insertRule(`
        .animate-cart-count {
            animation: pulse 0.3s ease-in-out;
        }
    `, styleSheet.cssRules.length);
});
document.addEventListener('DOMContentLoaded', () => {
    const subscribeForm = document.getElementById('subscribeForm');
    const emailInput = document.getElementById('emailInput');

    if (subscribeForm) {
        subscribeForm.addEventListener('submit', (event) => {
            // Prevent the default form submission (which reloads the page)
            event.preventDefault(); 

            const email = emailInput.value;

            if (email) {
                // Display confirmation message
                alert(`Thank you for subscribing! We'll send updates to: ${email}`);
                
                // Clear the input field
                emailInput.value = '';

                // For a real application, you would send 'email' to your server here:
                /* fetch('/api/subscribe', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email: email })
                }).then(response => {
                    // Handle server response
                });
                */
            } else {
                alert("Please enter a valid email address.");
            }
        });
    }
});
document.addEventListener('DOMContentLoaded', () => {
    // You could add interactivity here, for example:
    // - If you wanted to make the testimonial cards clickable to show a full review.
    // - If you were to implement a carousel or slider for these testimonials.

    const testimonialCards = document.querySelectorAll('.testimonial-card');

    testimonialCards.forEach(card => {
        card.addEventListener('click', () => {
            // console.log('Testimonial card clicked:', card.querySelector('.customer-name').textContent);
            // alert('Read full review by ' + card.querySelector('.customer-name').textContent);
            // Add custom logic here, e.g., open a modal with the full review.
        });
    });

    // Or, for a potential carousel:
    // initializeCarousel(); 
});

// function initializeCarousel() {
//    // Logic for a testimonial carousel would go here
// }
document.addEventListener('DOMContentLoaded', () => {
    const searchForm = document.querySelector('.search-form-group');
    const searchInput = document.getElementById('themeSearchInput');

    if (searchForm) {
        searchForm.addEventListener('submit', (event) => {
            // Stop the page from reloading
            event.preventDefault(); 

            const query = searchInput.value.trim();

            if (query) {
                // Determine if the input looks like an email for context
                const isEmail = query.includes('@') && query.includes('.');
                const message = isEmail 
                    ? `Thank you for providing your email: ${query}. We will be in touch!`
                    : `Searching for: "${query}"... (Simulated)`;

                alert(message);
                
                // Clear the input after submission
                searchInput.value = '';

                // In a real application, you would send the query to a search API or an email service here.
            } else {
                alert("Please enter a search term or email address.");
            }
        });
    }
});
document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Get DOM Elements ---
    const sortDropdownBtn = document.getElementById('sortDropdownBtn');
    const sortOptions = document.getElementById('sortOptions');
    const filterTitles = document.querySelectorAll('.filter-title');
    const gridLayoutBtn = document.getElementById('gridLayoutBtn');
    const listLayoutBtn = document.getElementById('listLayoutBtn');
    const productsGridContainer = document.getElementById('productsGridContainer');
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    const cartCountElement = document.getElementById('cart-count');
    const cartModal = document.getElementById('cartModal');
    const closeModalBtn = document.getElementById('closeModal');
    const keepBrowsingBtn = document.getElementById('keepBrowsingBtn');
    const checkoutBtn = document.getElementById('checkoutBtn');

    // Modal product details elements
    const modalProductPrice = document.getElementById('modal-product-price');
    const modalProductImage = document.getElementById('modal-product-image');
    const modalLicense = document.getElementById('modal-license');
    const modalSupport = document.getElementById('modal-support');

    let cartItemCount = 0; // State variable for the cart count

    // --- 2. Core Functions ---

    /**
     * Increments the cart count in the navbar and adds a pulse animation.
     */
    function updateCartCount() {
        cartItemCount++;
        cartCountElement.textContent = cartItemCount;
        cartCountElement.classList.add('animate-cart-count');
        setTimeout(() => {
            cartCountElement.classList.remove('animate-cart-count');
        }, 300);
    }

    /**
     * Shows the modal with product details.
     */
    function showModal(productPrice, productImage, license, support) {
        modalProductPrice.textContent = `$${productPrice}`;
        modalProductImage.src = productImage;
        modalLicense.textContent = license;
        modalSupport.textContent = support;
        cartModal.style.display = 'flex';
    }

    /**
     * Hides the modal.
     */
    function hideModal() {
        cartModal.style.display = 'none';
    }

    // --- 3. Event Listeners ---

    // --- A. Top Controls (Sort & Layout) ---

    // Sort Dropdown Toggle (Hover/Click)
    let sortOptionsTimeout;
    sortDropdownBtn.addEventListener('mouseenter', () => {
        clearTimeout(sortOptionsTimeout);
        sortOptions.classList.add('show');
        sortDropdownBtn.classList.add('active'); // Rotate caret
    });
    sortDropdownBtn.addEventListener('mouseleave', () => {
        sortOptionsTimeout = setTimeout(() => {
            sortOptions.classList.remove('show');
            sortDropdownBtn.classList.remove('active');
        }, 200); // Small delay to allow moving mouse to options
    });
    sortOptions.addEventListener('mouseenter', () => {
        clearTimeout(sortOptionsTimeout);
    });
    sortOptions.addEventListener('mouseleave', () => {
        sortOptionsTimeout = setTimeout(() => {
            sortOptions.classList.remove('show');
            sortDropdownBtn.classList.remove('active');
        }, 200);
    });

    // Handle sort option selection
    sortOptions.addEventListener('click', (event) => {
        if (event.target.tagName === 'A') {
            event.preventDefault(); // Prevent page refresh
            const selectedSort = event.target.dataset.sort;
            sortDropdownBtn.innerHTML = `${event.target.textContent} <i class="fas fa-caret-up"></i>`;
            
            // Remove 'selected' from all, add to clicked one
            sortOptions.querySelectorAll('a').forEach(link => link.classList.remove('selected'));
            event.target.classList.add('selected');

            sortOptions.classList.remove('show');
            sortDropdownBtn.classList.remove('active'); // Reset caret

            console.log("Sort by:", selectedSort);
            // Here you would implement actual sorting logic for products
        }
    });

    // Layout Toggle Buttons
    gridLayoutBtn.addEventListener('click', () => {
        productsGridContainer.classList.remove('list-view');
        gridLayoutBtn.classList.add('active');
        listLayoutBtn.classList.remove('active');
    });

    listLayoutBtn.addEventListener('click', () => {
        productsGridContainer.classList.add('list-view');
        listLayoutBtn.classList.add('active');
        gridLayoutBtn.classList.remove('active');
    });

    // --- B. Left Filters (Accordion & Hover) ---

    filterTitles.forEach(title => {
        const filterOptionsContent = title.nextElementSibling; // The content div
        let filterTimeout;

        // Click to toggle accordion
        title.addEventListener('click', () => {
            title.classList.toggle('active');
            filterOptionsContent.classList.toggle('show');
            // Accessibility: Set aria-expanded attribute
            const isExpanded = title.classList.contains('active');
            title.setAttribute('aria-expanded', isExpanded);
        });

        // Hover effect for filter title
        title.addEventListener('mouseenter', () => {
            clearTimeout(filterTimeout);
            if (!title.classList.contains('active')) { // Only open on hover if not already open
                filterOptionsContent.classList.add('show');
            }
        });

        title.addEventListener('mouseleave', () => {
            filterTimeout = setTimeout(() => {
                if (!title.classList.contains('active')) {
                    filterOptionsContent.classList.remove('show');
                }
            }, 200); // Small delay
        });

        // Keep content open if mouse enters it
        filterOptionsContent.addEventListener('mouseenter', () => {
            clearTimeout(filterTimeout);
        });

        filterOptionsContent.addEventListener('mouseleave', () => {
            filterTimeout = setTimeout(() => {
                if (!title.classList.contains('active')) {
                    filterOptionsContent.classList.remove('show');
                }
            }, 200);
        });

        // Handle filter option changes (radio buttons)
        filterOptionsContent.addEventListener('change', (event) => {
            if (event.target.type === 'radio') {
                console.log(`Filter: ${event.target.name} - Value: ${event.target.value}`);
                // Here you would apply actual filtering logic to your products
            }
        });
    });

    // --- C. Product Cards & Modal ---

    // "Add to Cart" buttons
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const productPrice = event.currentTarget.dataset.productPrice;
            const productImage = event.currentTarget.dataset.productImage;
            const license = event.currentTarget.dataset.license;
            const support = event.currentTarget.dataset.support;

            updateCartCount(); // Update the navbar cart count
            showModal(productPrice, productImage, license, support); // Show the modal
        });
    });

    // Modal Close button (X)
    closeModalBtn.addEventListener('click', hideModal);

    // "Keep Browsing" button
    keepBrowsingBtn.addEventListener('click', hideModal);

    // "Go to Checkout" button
    checkoutBtn.addEventListener('click', () => {
        alert("Redirecting to the checkout page! (Simulated for this demo)");
        hideModal(); 
        // In a real application: window.location.href = '/checkout';
    });

    // Close modal if user clicks outside of it
    window.addEventListener('click', (event) => {
        if (event.target === cartModal) {
            hideModal();
        }
    });
    
});
document.addEventListener('DOMContentLoaded', () => {
    // --- 1. Get DOM Elements ---
    const sortDropdownBtn = document.getElementById('sortDropdownBtn');
    const sortOptions = document.getElementById('sortOptions');
    const filterTitles = document.querySelectorAll('.filter-title');
    const gridLayoutBtn = document.getElementById('gridLayoutBtn');
    const listLayoutBtn = document.getElementById('listLayoutBtn');
    const productsGridContainer = document.getElementById('productsGridContainer');
    const addToCartButtons = document.querySelectorAll('.add-to-cart-btn');
    const cartCountElement = document.getElementById('cart-count');
    const cartModal = document.getElementById('cartModal');
    const closeModalBtn = document.getElementById('closeModal');
    const keepBrowsingBtn = document.getElementById('keepBrowsingBtn');
    const checkoutBtn = document.getElementById('checkoutBtn');

    // Modal product details elements
    const modalProductImage = document.getElementById('modal-product-image');
    const modalProductPrice = document.getElementById('modal-product-price');
    const modalLicense = document.getElementById('modal-license');
    const modalSupport = document.getElementById('modal-support');

    let cartItemCount = 0; // State variable for the cart count

    // --- 2. Core Functions ---

    /**
     * Increments the cart count in the navbar and adds a pulse animation.
     */
    function updateCartCount() {
        cartItemCount++;
        cartCountElement.textContent = cartItemCount;
        cartCountElement.classList.add('animate-cart-count');
        // Remove animation class after a short delay
        setTimeout(() => {
            cartCountElement.classList.remove('animate-cart-count');
        }, 300);
    }

    /**
     * Shows the modal with product details and handles the thumbnail image.
     */
    function showModal(productPrice, productImage, license, support) {
        // Reset image display state
        modalProductImage.style.display = ''; 

        // 1. Set source and error handler
        modalProductImage.src = productImage; 
        modalProductImage.onerror = function() {
            // If the image fails to load, hide the image element
            modalProductImage.style.display = 'none'; 
            console.error("Failed to load thumbnail image:", productImage);
        };
        
        // 2. Fallback for immediate empty source (as per CSS fix)
        if (!productImage || productImage.trim() === "") {
             modalProductImage.style.display = 'none';
        }

        // 3. Update text content
        modalProductPrice.textContent = `$${productPrice}`;
        modalLicense.textContent = license;
        modalSupport.textContent = support;

        // 4. Display the modal
        cartModal.style.display = 'flex';
    }

    /**
     * Hides the modal.
     */
    function hideModal() {
        cartModal.style.display = 'none';
    }

    // --- 3. Event Listeners ---

    // --- A. Top Controls (Sort & Layout) ---

    // Sort Dropdown Toggle (Hover/Click)
    let sortOptionsTimeout;

    // Open on hover
    sortDropdownBtn.addEventListener('mouseenter', () => {
        clearTimeout(sortOptionsTimeout);
        sortOptions.classList.add('show');
        sortDropdownBtn.classList.add('active'); // Rotate caret
    });
    // Close on mouse leave (with delay)
    const handleSortMouseLeave = () => {
        sortOptionsTimeout = setTimeout(() => {
            sortOptions.classList.remove('show');
            sortDropdownBtn.classList.remove('active');
        }, 200); 
    };
    sortDropdownBtn.addEventListener('mouseleave', handleSortMouseLeave);
    sortOptions.addEventListener('mouseleave', handleSortMouseLeave);

    // Keep open when hovering over options
    sortOptions.addEventListener('mouseenter', () => {
        clearTimeout(sortOptionsTimeout);
    });

    // Handle sort option selection
    sortOptions.addEventListener('click', (event) => {
        if (event.target.tagName === 'A') {
            event.preventDefault(); 
            const selectedText = event.target.textContent;
            
            // Update button text and reset caret
            sortDropdownBtn.innerHTML = `${selectedText} <i class="fas fa-caret-up"></i>`;
            
            // Highlight selected option
            sortOptions.querySelectorAll('a').forEach(link => link.classList.remove('selected'));
            event.target.classList.add('selected');

            // Close the dropdown
            sortOptions.classList.remove('show');
            sortDropdownBtn.classList.remove('active'); 

            console.log("Sort by:", event.target.dataset.sort);
            // Implement product sorting logic here
        }
    });

    // Layout Toggle Buttons (Vertical to Horizontal Card View)
    gridLayoutBtn.addEventListener('click', () => {
        productsGridContainer.classList.remove('list-view');
        gridLayoutBtn.classList.add('active');
        listLayoutBtn.classList.remove('active');
    });

    listLayoutBtn.addEventListener('click', () => {
        productsGridContainer.classList.add('list-view');
        listLayoutBtn.classList.add('active');
        gridLayoutBtn.classList.remove('active');
    });

    // --- B. Left Filters (Accordion & Hover) ---

    filterTitles.forEach(title => {
        const filterOptionsContent = title.nextElementSibling;
        let filterTimeout;

        // Click to toggle accordion
        title.addEventListener('click', () => {
            title.classList.toggle('active');
            filterOptionsContent.classList.toggle('show');
            const isExpanded = title.classList.contains('active');
            title.setAttribute('aria-expanded', isExpanded);
        });

        // Hover effect: Open filter options on hover if not already open
        title.addEventListener('mouseenter', () => {
            clearTimeout(filterTimeout);
            // Check if it's not collapsed
            if (!title.classList.contains('active')) { 
                filterOptionsContent.classList.add('show');
            }
        });

        // Hover effect: Close filter options on mouse leave (with delay)
        const handleFilterMouseLeave = () => {
            filterTimeout = setTimeout(() => {
                // Only close if it was opened by hover (i.e., not actively clicked)
                if (!title.classList.contains('active')) {
                    filterOptionsContent.classList.remove('show');
                }
            }, 200); 
        };
        title.addEventListener('mouseleave', handleFilterMouseLeave);
        filterOptionsContent.addEventListener('mouseleave', handleFilterMouseLeave);

        // Keep content open if mouse enters it
        filterOptionsContent.addEventListener('mouseenter', () => {
            clearTimeout(filterTimeout);
        });

        // Handle filter option changes (radio buttons)
        filterOptionsContent.addEventListener('change', (event) => {
            if (event.target.type === 'radio') {
                console.log(`Filter Applied: ${event.target.name} - Value: ${event.target.value}`);
                // Implement product filtering logic here
            }
        });
    });

    // --- C. Product Cards & Modal ---

    // "Add to Cart" buttons
    addToCartButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const productPrice = event.currentTarget.dataset.productPrice;
            const productImage = event.currentTarget.dataset.productImage;
            const license = event.currentTarget.dataset.license;
            const support = event.currentTarget.dataset.support;

            updateCartCount(); // Update the navbar cart count
            showModal(productPrice, productImage, license, support); // Show the modal
        });
    });

    // Modal Close button (X)
    closeModalBtn.addEventListener('click', hideModal);

    // "Keep Browsing" button: closes modal, stays on the current page
    keepBrowsingBtn.addEventListener('click', hideModal);

    // "Go to Checkout" button: simulates redirect to checkout
    checkoutBtn.addEventListener('click', () => {
        alert("Redirecting to the checkout page! (Simulated for this demo)");
        hideModal(); 
        // In a real application: window.location.href = '/checkout';
    });

    // Close modal if user clicks outside of it
    window.addEventListener('click', (event) => {
        if (event.target === cartModal) {
            hideModal();
        }
    });
});
// --- Get New Modal Elements ---
const openSignInModalBtn = document.getElementById('openSignInModal');
const signInModal = document.getElementById('signInModal');
const closeSignInModalBtn = document.getElementById('closeSignInModal');

// --- New Modal Functions ---
function openSignInModal() {
    signInModal.style.display = 'flex'; // Use flex to center the modal
}

function closeSignInModal() {
    signInModal.style.display = 'none';
}

// --- New Event Listeners ---
if (openSignInModalBtn) {
    openSignInModalBtn.addEventListener('click', (event) => {
        event.preventDefault(); // Prevent default link behavior
        openSignInModal();
    });
}

if (closeSignInModalBtn) {
    closeSignInModalBtn.addEventListener('click', closeSignInModal);
}

// Close modal if user clicks outside of the modal content
window.addEventListener('click', (event) => {
    if (event.target === signInModal) {
        closeSignInModal();
    }
});