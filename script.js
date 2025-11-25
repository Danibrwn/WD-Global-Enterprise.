// Main JavaScript for TechHub Website

document.addEventListener('DOMContentLoaded', function() {
    // Category filtering functionality
    initializeCategoryFilter();
    
    // Update WhatsApp links with actual number
    updateWhatsAppLinks();
    
    // Initialize cart functionality
    initializeCart();
    
    // Smooth scrolling for navigation links
    initializeSmoothScrolling();
    
    // Add animation to product cards on scroll
    initializeScrollAnimations();
});

// Category Filtering
function initializeCategoryFilter() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    const productCards = document.querySelectorAll('.product-card');
    
    categoryButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove active class from all buttons
            categoryButtons.forEach(btn => btn.classList.remove('active'));
            
            // Add active class to clicked button
            this.classList.add('active');
            
            const category = this.getAttribute('data-category');
            
            // Show/hide products based on category
            productCards.forEach(card => {
                if (category === 'all' || card.getAttribute('data-category').includes(category)) {
                    card.style.display = 'block';
                    // Add fade-in animation
                    card.style.animation = 'fadeIn 0.5s ease-in';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });
}

// Update WhatsApp Links
function updateWhatsAppLinks() {
    // Replace with your actual WhatsApp number (without +, spaces, or special characters)
    const whatsappNumber = "1234567890"; 
    
    const whatsappLinks = document.querySelectorAll('.whatsapp-button');
    
    whatsappLinks.forEach(link => {
        const currentHref = link.getAttribute('href');
        // Extract the product name from the link text or data attribute
        const productName = link.closest('.product-card').querySelector('.product-name').textContent;
        const newHref = `https://wa.me/${whatsappNumber}?text=Hi,%20I'm%20interested%20in%20${encodeURIComponent(productName)}`;
        link.setAttribute('href', newHref);
    });
}

// Shopping Cart Functionality
function initializeCart() {
    const cartIcon = document.querySelector('.cart-icon');
    const cartCount = document.querySelector('.cart-count');
    let cartItems = 0;
    
    // Example: Add to cart when WhatsApp button is clicked
    const whatsappButtons = document.querySelectorAll('.whatsapp-button');
    
    whatsappButtons.forEach(button => {
        button.addEventListener('click', function() {
            cartItems++;
            updateCartCount(cartItems);
            
            // You can add more cart functionality here
            // For now, we're just counting clicks as "interest"
        });
    });
    
    function updateCartCount(count) {
        cartCount.textContent = count;
        // Add animation
        cartCount.style.transform = 'scale(1.3)';
        setTimeout(() => {
            cartCount.style.transform = 'scale(1)';
        }, 300);
    }
}

// Smooth Scrolling for Navigation Links
function initializeSmoothScrolling() {
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                window.scrollTo({
                    top: targetSection.offsetTop - 80, // Adjust for header height
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Scroll Animations for Product Cards
function initializeScrollAnimations() {
    const productCards = document.querySelectorAll('.product-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });
    
    productCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
}

// Add CSS for fadeIn animation
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from { opacity: 0; transform: translateY(20px); }
        to { opacity: 1; transform: translateY(0); }
    }
`;
document.head.appendChild(style);

// Product Search Functionality (Optional Enhancement)
function initializeSearch() {
    // This would require adding a search input to your HTML
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = 'Search products...';
    searchInput.style.padding = '10px';
    searchInput.style.borderRadius = '20px';
    searchInput.style.border = '1px solid var(--primary-light)';
    searchInput.style.marginLeft = '20px';
    
    // You would need to insert this into your header
    // For now, this is just a template for future enhancement
}

// Newsletter Signup (Optional Enhancement)
function initializeNewsletter() {
    // This would handle newsletter signup form submission
    // For now, this is just a template for future enhancement
}

// Product Image Zoom (Optional Enhancement)
function initializeImageZoom() {
    const productImages = document.querySelectorAll('.product-image img');
    
    productImages.forEach(img => {
        img.addEventListener('click', function() {
            // Create modal with enlarged image
            // For now, this is just a template for future enhancement
        });
    });
}