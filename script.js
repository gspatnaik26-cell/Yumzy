/* =========================================
   1. GLOBAL VARIABLES
========================================= */

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");

const categoryCards = document.querySelectorAll(".category-card");
const restaurantCards = document.querySelectorAll(".restaurant-card");

const filterButtons = document.querySelectorAll(".filter-btn");

let activeCategory = "all";
let searchQuery = "";


/* =========================================
   2. HELPER FUNCTIONS
========================================= */

// Select an element safely
function selectElement(selector) {
    return document.querySelector(selector);
}

// Select multiple elements
function selectAll(selector) {
    return document.querySelectorAll(selector);
}

// Normalize text for searching
function normalizeText(value) {
    return String(value || "").toLowerCase().trim();
}


/* =========================================
   3. MOBILE NAVIGATION
========================================= */

if (menuToggle && navMenu) {

    menuToggle.addEventListener("click", () => {

        const isOpen = navMenu.classList.toggle("active");

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.innerHTML = isOpen
            ? '<i class="fas fa-times"></i>'
            : '<i class="fas fa-bars"></i>';

    });

}


// Close mobile menu when clicking a navigation link

selectAll(".nav-link").forEach(link => {

    link.addEventListener("click", () => {

        navMenu?.classList.remove("active");

        menuToggle?.setAttribute("aria-expanded", "false");

        if (menuToggle) {
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }

    });

});


// Close menu when clicking outside

document.addEventListener("click", event => {

    if (
        navMenu &&
        menuToggle &&
        !navMenu.contains(event.target) &&
        !menuToggle.contains(event.target)
    ) {

        navMenu.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.innerHTML = '<i class="fas fa-bars"></i>';

    }

});


/* =========================================
   4. ACTIVE NAVIGATION LINK
========================================= */

const navLinks = selectAll(".nav-link");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item => {
            item.classList.remove("active");
        });

        link.classList.add("active");

    });

});


/* =========================================
   5. RESTAURANT SEARCH FUNCTION
========================================= */

function searchRestaurants() {

    if (!searchInput) return;

    searchQuery = normalizeText(searchInput.value);

    filterRestaurants();

}


// Search button

if (searchBtn) {

    searchBtn.addEventListener("click", searchRestaurants);

}


// Search while typing

if (searchInput) {

    searchInput.addEventListener("input", searchRestaurants);

    searchInput.addEventListener("keydown", event => {

        if (event.key === "Enter") {

            event.preventDefault();

            searchRestaurants();

            document.getElementById("restaurants")
                ?.scrollIntoView({ behavior: "smooth" });

        }

    });

}


/* =========================================
   6. POPULAR SEARCHES
========================================= */

selectAll(".popular-searches a").forEach(link => {

    link.addEventListener("click", event => {

        const searchTerm = link.textContent.trim();

        if (searchInput) {

            searchInput.value = searchTerm;

            searchRestaurants();

        }

    });

});


/* =========================================
   7. CATEGORY FILTERING
========================================= */

categoryCards.forEach(card => {

    card.addEventListener("click", () => {

        // Remove active class from all categories

        categoryCards.forEach(item => {
            item.classList.remove("active");
        });

        // Activate selected category

        card.classList.add("active");

        // Save selected category

        activeCategory = normalizeText(
            card.dataset.category || "all"
        );

        // Update restaurant display

        filterRestaurants();

        // Scroll to restaurants

        document.getElementById("restaurants")
            ?.scrollIntoView({ behavior: "smooth" });

    });

});


/* =========================================
   8. RESTAURANT FILTER BUTTONS
========================================= */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(item => {
            item.classList.remove("active");
        });

        button.classList.add("active");

        activeCategory = normalizeText(
            button.dataset.filter || "all"
        );

        // Synchronize category cards

        categoryCards.forEach(card => {

            card.classList.toggle(
                "active",
                normalizeText(card.dataset.category) === activeCategory
            );

        });

        filterRestaurants();

    });

});


/* =========================================
   9. MAIN FILTER FUNCTION
========================================= */

function filterRestaurants() {

    const noResults = document.querySelector(".no-results");

    let visibleCount = 0;

    restaurantCards.forEach(card => {

        // Read restaurant information

        const name = normalizeText(
            card.querySelector("h3")?.textContent
        );

        const description = normalizeText(
            card.querySelector(".restaurant-description")?.textContent
        );

        const category = normalizeText(
            card.dataset.category
        );

        const searchContent = normalizeText(
            card.textContent
        );

        // Check selected category

        const matchesCategory =
            activeCategory === "all" ||
            category === activeCategory;

        // Check search query

        const matchesSearch =
            !searchQuery ||
            name.includes(searchQuery) ||
            description.includes(searchQuery) ||
            searchContent.includes(searchQuery);

        // Display matching cards

        const shouldShow =
            matchesCategory && matchesSearch;

        card.classList.toggle("hidden", !shouldShow);

        if (shouldShow) {
            visibleCount++;
        }

    });


    // Display no results message

    if (noResults) {

        noResults.hidden = visibleCount !== 0;

    }

}


/* =========================================
   10. VIEW ALL CATEGORIES
========================================= */

selectAll(".view-all-link").forEach(link => {

    link.addEventListener("click", () => {

        activeCategory = "all";

        searchQuery = "";

        if (searchInput) {
            searchInput.value = "";
        }

        categoryCards.forEach(card => {

            card.classList.toggle(
                "active",
                card.dataset.category === "all"
            );

        });

        filterButtons.forEach(button => {

            button.classList.toggle(
                "active",
                button.dataset.filter === "all"
            );

        });

        filterRestaurants();

    });

});


/* =========================================
   11. INITIAL FILTER SETUP
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    filterRestaurants();

});
/* =========================================
   1. CART VARIABLES
========================================= */

let cart = [];

const cartBtn = document.querySelector(".cart-btn");
const cartSidebar = document.querySelector(".cart-sidebar");
const cartOverlay = document.querySelector(".cart-overlay");

const closeCartBtn = document.querySelector(".close-cart");
const cartItemsContainer = document.querySelector(".cart-items");

const cartCount = document.getElementById("cartCount");

const cartSubtotal = document.getElementById("cartSubtotal");
const cartDelivery = document.getElementById("cartDelivery");
const cartTotal = document.getElementById("cartTotal");

const checkoutBtn = document.querySelector(".checkout-btn");

const DELIVERY_CHARGE = 40;
const FREE_DELIVERY_LIMIT = 499;


/* =========================================
   2. OPEN CART
========================================= */

function openCart() {

    if (!cartSidebar || !cartOverlay) return;

    cartSidebar.classList.add("active");
    cartOverlay.classList.add("active");

    document.body.style.overflow = "hidden";

}


/* =========================================
   3. CLOSE CART
========================================= */

function closeCart() {

    cartSidebar?.classList.remove("active");
    cartOverlay?.classList.remove("active");

    document.body.style.overflow = "";

}


// Cart button

cartBtn?.addEventListener("click", openCart);


// Close button

closeCartBtn?.addEventListener("click", closeCart);


// Overlay click

cartOverlay?.addEventListener("click", closeCart);


// Escape key

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeCart();
    }

});


/* =========================================
   4. GET FOOD DETAILS
========================================= */

function getFoodDetails(button) {

    const card = button.closest(".restaurant-card");

    if (!card) return null;

    const name =
        card.querySelector("h3")?.textContent.trim() ||
        "Delicious Food";

    const image =
        card.querySelector("img")?.getAttribute("src") ||
        "images/extra/logo.png";

    const priceElement = card.querySelector(".food-price");

    const priceText = priceElement?.textContent || "0";

    const price = Number(
        priceText.replace(/[^\d.]/g, "")
    );

    if (!Number.isFinite(price) || price <= 0) {
        showToast("Invalid food price!", "error");
        return null;
    }

    const id =
        card.dataset.id ||
        name.toLowerCase().replace(/\s+/g, "-");

    return {
        id,
        name,
        image,
        price
    };

}


/* =========================================
   5. ADD TO CART
========================================= */

function addToCart(food) {

    if (!food) return;

    const existingItem = cart.find(
        item => item.id === food.id
    );

    if (existingItem) {

        existingItem.quantity++;

    } else {

        cart.push({
            ...food,
            quantity: 1
        });

    }

    renderCart();

    showToast(food.name + " added to cart!");

}


// Add buttons

document.addEventListener("click", event => {

    const button = event.target.closest(".add-cart-btn");

    if (!button) return;

    const food = getFoodDetails(button);

    if (food) {
        addToCart(food);
    }

});


/* =========================================
   6. REMOVE CART ITEM
========================================= */

function removeCartItem(id) {

    cart = cart.filter(item => item.id !== id);

    renderCart();

    showToast("Item removed from cart!");

}


/* =========================================
   7. CHANGE QUANTITY
========================================= */

function changeQuantity(id, change) {

    const item = cart.find(
        product => product.id === id
    );

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {

        removeCartItem(id);

        return;

    }

    renderCart();

}


/* =========================================
   8. CALCULATE CART TOTALS
========================================= */

function calculateCartTotals() {

    const subtotal = cart.reduce(
        (total, item) => {
            return total + item.price * item.quantity;
        },
        0
    );

    const delivery = subtotal === 0
        ? 0
        : subtotal >= FREE_DELIVERY_LIMIT
            ? 0
            : DELIVERY_CHARGE;

    const total = subtotal + delivery;

    return {
        subtotal,
        delivery,
        total
    };

}


/* =========================================
   9. UPDATE CART COUNT
========================================= */

function updateCartCount() {

    const totalItems = cart.reduce(
        (total, item) => total + item.quantity,
        0
    );

    if (cartCount) {
        cartCount.textContent = totalItems;
    }

}


/* =========================================
   10. RENDER CART ITEMS
========================================= */

function renderCart() {

    if (!cartItemsContainer) return;

    updateCartCount();

    const totals = calculateCartTotals();

    // Empty cart

    if (cart.length === 0) {

        cartItemsContainer.innerHTML = `
            <div class="empty-cart">

                <img
                    src="images/extra/empty-cart.png"
                    alt="Empty shopping cart"
                >

                <h3>Your cart is empty!</h3>

                <p>
                    Looks like you haven't added
                    anything delicious yet.
                </p>

                <button class="continue-shopping">
                    Explore Food
                </button>

            </div>
        `;

    } else {

        // Cart items

        cartItemsContainer.innerHTML = cart.map(item => `

            <div class="cart-item">

                <img
                    src="${escapeHTML(item.image)}"
                    alt="${escapeHTML(item.name)}"
                >

                <div class="cart-item-info">

                    <h4>${escapeHTML(item.name)}</h4>

                    <p>₹${item.price.toFixed(2)}</p>

                    <div class="cart-item-controls">

                        <button
                            data-cart-action="decrease"
                            data-id="${escapeHTML(item.id)}"
                            aria-label="Decrease quantity"
                        >
                            -
                        </button>

                        <span>${item.quantity}</span>

                        <button
                            data-cart-action="increase"
                            data-id="${escapeHTML(item.id)}"
                            aria-label="Increase quantity"
                        >
                            +
                        </button>

                    </div>

                </div>

                <button
                    class="remove-cart-item"
                    data-cart-action="remove"
                    data-id="${escapeHTML(item.id)}"
                    aria-label="Remove ${escapeHTML(item.name)}"
                >
                    <i class="fas fa-trash"></i>
                </button>

            </div>

        `).join("");

    }


    // Update prices

    if (cartSubtotal) {
        cartSubtotal.textContent =
            "₹" + totals.subtotal.toFixed(2);
    }

    if (cartDelivery) {
        cartDelivery.textContent =
            totals.delivery === 0 && totals.subtotal > 0
                ? "FREE"
                : "₹" + totals.delivery.toFixed(2);
    }

    if (cartTotal) {
        cartTotal.textContent =
            "₹" + totals.total.toFixed(2);
    }

    // Update checkout button

    if (checkoutBtn) {

        checkoutBtn.disabled = cart.length === 0;

        checkoutBtn.style.opacity =
            cart.length === 0 ? "0.5" : "1";

    }

}


/* =========================================
   11. SAFE HTML ESCAPING
========================================= */

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return entities[character];

    });

}


/* =========================================
   12. CART BUTTON ACTIONS
========================================= */

cartItemsContainer?.addEventListener("click", event => {

    const button = event.target.closest("[data-cart-action]");

    if (!button) return;

    const id = button.dataset.id;
    const action = button.dataset.cartAction;

    if (action === "increase") {

        changeQuantity(id, 1);

    }

    else if (action === "decrease") {

        changeQuantity(id, -1);

    }

    else if (action === "remove") {

        removeCartItem(id);

    }

});


/* =========================================
   13. CONTINUE SHOPPING
========================================= */

cartItemsContainer?.addEventListener("click", event => {

    if (event.target.closest(".continue-shopping")) {

        closeCart();

        document.getElementById("restaurants")
            ?.scrollIntoView({ behavior: "smooth" });

    }

});


/* =========================================
   14. FREE DELIVERY MESSAGE
========================================= */

function getDeliveryMessage() {

    const subtotal = calculateCartTotals().subtotal;

    if (subtotal === 0) {
        return "Add something delicious to your cart!";
    }

    if (subtotal >= FREE_DELIVERY_LIMIT) {
        return "Congratulations! You unlocked free delivery!";
    }

    const remaining = FREE_DELIVERY_LIMIT - subtotal;

    return "Add ₹" + remaining.toFixed(2) +
        " more for free delivery!";

}


/* =========================================
   15. INITIAL CART RENDER
========================================= */

renderCart();

/* =========================================
   1. TOAST NOTIFICATION SYSTEM
========================================= */

function showToast(message, type = "success") {

    let toastContainer = document.querySelector(".toast-container");

    // Create container if missing

    if (!toastContainer) {

        toastContainer = document.createElement("div");

        toastContainer.className = "toast-container";

        document.body.appendChild(toastContainer);

    }

    const toast = document.createElement("div");

    toast.className = "toast-message";

    const icon = type === "error"
        ? "fa-circle-exclamation"
        : "fa-circle-check";

    const iconColor = type === "error"
        ? "#ff5555"
        : "#45c58a";

    const iconElement = document.createElement("i");

    iconElement.className = `fas ${icon}`;
    iconElement.style.color = iconColor;

    const messageElement = document.createElement("span");

    messageElement.textContent = message;

    toast.append(iconElement, messageElement);

    toastContainer.appendChild(toast);

    requestAnimationFrame(() => {
        toast.classList.add("show");
    });

    setTimeout(() => {

        toast.classList.remove("show");

        setTimeout(() => toast.remove(), 300);

    }, 3000);

}


/* =========================================
   2. LOGIN / SIGNUP MODAL ELEMENTS
========================================= */

const loginBtn = document.querySelector(".login-btn");

let loginModal = document.querySelector(".modal-overlay");

let currentUser = null;


/* =========================================
   3. CREATE LOGIN MODAL
========================================= */

function createLoginModal() {

    if (loginModal) return;

    loginModal = document.createElement("div");

    loginModal.className = "modal-overlay";

    loginModal.innerHTML = `

        <div class="login-modal">

            <button class="modal-close" aria-label="Close modal">
                <i class="fas fa-times"></i>
            </button>

            <div class="login-header">

                <img src="images/extra/logo.png" alt="Yumzy">

                <h2>Welcome to <span>Yumzy!</span></h2>

                <p>Login to enjoy delicious food.</p>

            </div>

            <form id="loginForm">

                <div class="form-group">

                    <label for="loginEmail">Email Address</label>

                    <input
                        type="email"
                        id="loginEmail"
                        placeholder="Enter your email"
                        required
                    >

                </div>

                <div class="form-group">

                    <label for="loginPassword">Password</label>

                    <input
                        type="password"
                        id="loginPassword"
                        placeholder="Enter your password"
                        minlength="6"
                        required
                    >

                </div>

                <button type="submit" class="login-submit-btn">
                    Login <i class="fas fa-arrow-right"></i>
                </button>

            </form>

            <div class="signup-link">

                <p>
                    Don't have an account?
                    <button type="button" class="switch-signup">
                        Sign Up
                    </button>
                </p>

            </div>

        </div>

    `;

    document.body.appendChild(loginModal);

    attachModalEvents();

}


/* =========================================
   4. CREATE SIGNUP MODAL
========================================= */

function createSignupModal() {

    if (loginModal) {
        loginModal.remove();
    }

    loginModal = document.createElement("div");

    loginModal.className = "modal-overlay";

    loginModal.innerHTML = `

        <div class="login-modal">

            <button class="modal-close" aria-label="Close modal">
                <i class="fas fa-times"></i>
            </button>

            <div class="login-header">

                <img src="images/extra/logo.png" alt="Yumzy">

                <h2>Join <span>Yumzy!</span></h2>

                <p>Create your account and discover delicious food.</p>

            </div>

            <form id="signupForm">

                <div class="form-group">

                    <label for="signupName">Full Name</label>

                    <input
                        type="text"
                        id="signupName"
                        placeholder="Enter your name"
                        minlength="2"
                        required
                    >

                </div>

                <div class="form-group">

                    <label for="signupEmail">Email Address</label>

                    <input
                        type="email"
                        id="signupEmail"
                        placeholder="Enter your email"
                        required
                    >

                </div>

                <div class="form-group">

                    <label for="signupPassword">Password</label>

                    <input
                        type="password"
                        id="signupPassword"
                        placeholder="Create a password"
                        minlength="6"
                        required
                    >

                </div>

                <div class="form-group">

                    <label for="confirmPassword">Confirm Password</label>

                    <input
                        type="password"
                        id="confirmPassword"
                        placeholder="Confirm your password"
                        minlength="6"
                        required
                    >

                </div>

                <button type="submit" class="login-submit-btn">
                    Create Account
                    <i class="fas fa-arrow-right"></i>
                </button>

            </form>

            <div class="signup-link">

                <p>
                    Already have an account?
                    <button type="button" class="switch-login">
                        Login
                    </button>
                </p>

            </div>

        </div>

    `;

    document.body.appendChild(loginModal);

    attachModalEvents();

}


/* =========================================
   5. MODAL EVENTS
========================================= */

function attachModalEvents() {

    const closeBtn = loginModal.querySelector(".modal-close");

    closeBtn?.addEventListener("click", closeLoginModal);

    loginModal.addEventListener("click", event => {

        if (event.target === loginModal) {
            closeLoginModal();
        }

    });

    loginModal.querySelector(".switch-signup")
        ?.addEventListener("click", createSignupModal);

    loginModal.querySelector(".switch-login")
        ?.addEventListener("click", createLoginModal);

    loginModal.querySelector("#loginForm")
        ?.addEventListener("submit", handleLogin);

    loginModal.querySelector("#signupForm")
        ?.addEventListener("submit", handleSignup);

}


/* =========================================
   6. OPEN AND CLOSE MODAL
========================================= */

function openLoginModal() {

    createLoginModal();

    requestAnimationFrame(() => {

        loginModal.classList.add("active");

    });

}

function closeLoginModal() {

    if (!loginModal) return;

    loginModal.classList.remove("active");

    setTimeout(() => {

        loginModal?.remove();

        loginModal = null;

    }, 300);

}


// Login button

loginBtn?.addEventListener("click", () => {

    if (currentUser) {

        const logout = confirm(
            `You are logged in as ${currentUser.name}. Do you want to log out?`
        );

        if (logout) {

            currentUser = null;

            updateUserInterface();

            showToast("You have logged out.");

        }

        return;

    }

    openLoginModal();

});


/* =========================================
   7. HANDLE SIGNUP
========================================= */

function handleSignup(event) {

    event.preventDefault();

    const name = document.getElementById("signupName").value.trim();

    const email = document.getElementById("signupEmail").value.trim().toLowerCase();

    const password = document.getElementById("signupPassword").value;

    const confirmPassword = document.getElementById("confirmPassword").value;

    if (name.length < 2) {

        showToast("Please enter a valid name.", "error");

        return;

    }

    if (password.length < 6) {

        showToast("Password must be at least 6 characters.", "error");

        return;

    }

    if (password !== confirmPassword) {

        showToast("Passwords do not match!", "error");

        return;

    }

    // Demo account: no real registration or password storage

    currentUser = {
        name,
        email
    };

    closeLoginModal();

    updateUserInterface();

    showToast("Welcome to Yumzy, " + name + "!");

}


/* =========================================
   8. HANDLE LOGIN
========================================= */

function handleLogin(event) {

    event.preventDefault();

    const email = document.getElementById("loginEmail").value.trim();

    const password = document.getElementById("loginPassword").value;

    if (!email || password.length < 6) {

        showToast("Please enter valid login details.", "error");

        return;

    }

    // Front-end demo login.
    // A real login requires a secure backend.

    currentUser = {
        name: email.split("@")[0],
        email
    };

    closeLoginModal();

    updateUserInterface();

    showToast("Welcome back to Yumzy!");

}


/* =========================================
   9. UPDATE USER INTERFACE
========================================= */

function updateUserInterface() {

    if (!loginBtn) return;

    if (currentUser) {

        loginBtn.innerHTML = `
            <i class="fas fa-user-circle"></i>
            ${escapeHTML(currentUser.name)}
        `;

    } else {

        loginBtn.innerHTML = `
            <i class="far fa-user"></i>
            Login
        `;

    }

}


/* =========================================
   10. WISHLIST SYSTEM
========================================= */

let wishlist = [];


function addToWishlist(food) {

    const existing = wishlist.find(
        item => item.id === food.id
    );

    if (existing) {

        wishlist = wishlist.filter(
            item => item.id !== food.id
        );

        showToast("Removed from wishlist.");

    } else {

        wishlist.push(food);

        showToast("Added to wishlist!");

    }

    updateWishlistButtons();

    renderWishlist();

}


/* =========================================
   11. WISHLIST BUTTONS
========================================= */

document.addEventListener("click", event => {

    const button = event.target.closest(".wishlist-btn");

    if (!button) return;

    const card = button.closest(".restaurant-card");

    if (!card) return;

    const name = card.querySelector("h3")?.textContent.trim();

    const image = card.querySelector("img")?.getAttribute("src");

    const priceText = card.querySelector(".food-price")?.textContent || "0";

    const price = Number(priceText.replace(/[^\d.]/g, ""));

    const id = card.dataset.id ||
        name.toLowerCase().replace(/\s+/g, "-");

    addToWishlist({
        id,
        name,
        image,
        price
    });

});


/* =========================================
   12. UPDATE WISHLIST BUTTONS
========================================= */

function updateWishlistButtons() {

    selectAll(".restaurant-card").forEach(card => {

        const button = card.querySelector(".wishlist-btn");

        if (!button) return;

        const name = card.querySelector("h3")?.textContent.trim();

        const id = card.dataset.id ||
            name.toLowerCase().replace(/\s+/g, "-");

        const isSaved = wishlist.some(
            item => item.id === id
        );

        button.classList.toggle("active", isSaved);

        button.innerHTML = isSaved
            ? '<i class="fas fa-heart"></i>'
            : '<i class="far fa-heart"></i>';

        button.setAttribute(
            "aria-label",
            isSaved ? "Remove from wishlist" : "Add to wishlist"
        );

    });

}


/* =========================================
   13. RENDER WISHLIST
========================================= */

function renderWishlist() {

    const wishlistContainer =
        document.querySelector(".wishlist-items");

    const wishlistCount =
        document.querySelector("#wishlistCount");

    if (wishlistCount) {

        wishlistCount.textContent = wishlist.length;

    }

    if (!wishlistContainer) return;

    if (wishlist.length === 0) {

        wishlistContainer.innerHTML = `
            <p class="empty-wishlist">
                Your wishlist is empty.
                Add your favorite food!
            </p>
        `;

        return;

    }

    wishlistContainer.innerHTML = wishlist.map(item => `

        <div class="wishlist-item">

            <img src="${escapeHTML(item.image)}"
                 alt="${escapeHTML(item.name)}">

            <div>
                <h4>${escapeHTML(item.name)}</h4>
                <p>₹${item.price.toFixed(2)}</p>
            </div>

            <button
                class="wishlist-remove"
                data-wishlist-remove="${escapeHTML(item.id)}"
                aria-label="Remove item"
            >
                <i class="fas fa-trash"></i>
            </button>

        </div>

    `).join("");

}


/* =========================================
   14. REMOVE FROM WISHLIST
========================================= */

document.addEventListener("click", event => {

    const button = event.target.closest("[data-wishlist-remove]");

    if (!button) return;

    const id = button.dataset.wishlistRemove;

    wishlist = wishlist.filter(
        item => item.id !== id
    );

    updateWishlistButtons();

    renderWishlist();

    showToast("Removed from wishlist.");

});


/* =========================================
   15. INITIALIZE USER FEATURES
========================================= */

updateWishlistButtons();

renderWishlist();

/* =========================================
   1. CONTACT FORM
========================================= */

const contactForm = document.querySelector(".contact-form");

if (contactForm) {

    contactForm.addEventListener("submit", event => {

        event.preventDefault();

        const name = contactForm.querySelector(
            'input[name="name"], input[type="text"]'
        )?.value.trim();

        const email = contactForm.querySelector(
            'input[type="email"]'
        )?.value.trim();

        const message = contactForm.querySelector(
            "textarea"
        )?.value.trim();

        if (!name || !email || !message) {

            showToast("Please fill in all fields!", "error");

            return;

        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

            showToast("Please enter a valid email!", "error");

            return;

        }

        if (message.length < 10) {

            showToast(
                "Message must contain at least 10 characters.",
                "error"
            );

            return;

        }

        // Demo only: no message is sent to a server.

        showToast("Thank you! Your message is ready.");

        contactForm.reset();

    });

}


/* =========================================
   2. NEWSLETTER SUBSCRIPTION
========================================= */

const newsletterForm = document.querySelector(".newsletter-form");

if (newsletterForm) {

    newsletterForm.addEventListener("submit", event => {

        event.preventDefault();

        const emailInput = newsletterForm.querySelector(
            'input[type="email"]'
        );

        const email = emailInput?.value.trim();

        if (!email) {

            showToast("Please enter your email!", "error");

            return;

        }

        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {

            showToast("Enter a valid email address!", "error");

            return;

        }

        // Demo only: subscription is not saved remotely.

        showToast("Thank you for subscribing!");

        newsletterForm.reset();

    });

}


/* =========================================
   3. BACK TO TOP BUTTON
========================================= */

let backToTop = document.querySelector(".back-to-top");


// Create button if it does not exist

if (!backToTop) {

    backToTop = document.createElement("button");

    backToTop.className = "back-to-top";

    backToTop.setAttribute("aria-label", "Back to top");

    backToTop.innerHTML = `
        <i class="fas fa-arrow-up"></i>
    `;

    document.body.appendChild(backToTop);

}


// Scroll to top

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


/* =========================================
   4. SCROLL EFFECTS
========================================= */

function handleScroll() {

    const scrollPosition = window.scrollY;

    // Back to top visibility

    backToTop?.classList.toggle(
        "active",
        scrollPosition > 400
    );

    // Header shadow

    const header = document.querySelector(".header");

    if (header) {

        header.classList.toggle(
            "scrolled",
            scrollPosition > 50
        );

    }

}


// Scroll listener

window.addEventListener("scroll", handleScroll, {
    passive: true
});

handleScroll();


/* =========================================
   5. SCROLL REVEAL ANIMATIONS
========================================= */

const revealElements = document.querySelectorAll(
    ".section-heading, .category-card, " +
    ".restaurant-card, .offer-card, " +
    ".feature-card, .testimonial-card, " +
    ".contact-info, .contact-form-wrapper"
);


// Reveal animation observer

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(
        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("revealed");

                    observer.unobserve(entry.target);

                }

            });

        },
        {
            threshold: 0.12
        }
    );

    revealElements.forEach(element => {

        element.classList.add("reveal");

        revealObserver.observe(element);

    });

}


/* =========================================
   6. FOOTER COPYRIGHT YEAR
========================================= */

const copyrightYear = document.getElementById("copyrightYear");

if (copyrightYear) {

    copyrightYear.textContent = new Date().getFullYear();

}


/* =========================================
   7. SMOOTH SCROLL NAVIGATION
========================================= */

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", event => {

        const targetId = link.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target = document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();

        target.scrollIntoView({
            behavior: "smooth",
            block: "start"
        });

    });

});


/* =========================================
   8. RESTAURANT CARD HOVER EFFECT
========================================= */

document.querySelectorAll(".restaurant-card").forEach(card => {

    card.addEventListener("mouseenter", () => {

        card.classList.add("hovered");

    });

    card.addEventListener("mouseleave", () => {

        card.classList.remove("hovered");

    });

});


/* =========================================
   9. CLOSE MODALS WITH ESCAPE
========================================= */

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        if (loginModal) {
            closeLoginModal();
        }

        closeCart();

    }

});


/* =========================================
   10. INITIALIZE WEBSITE
========================================= */

function initializeYumzy() {

    // Update cart display

    if (typeof renderCart === "function") {
        renderCart();
    }

    // Update wishlist

    if (typeof renderWishlist === "function") {
        renderWishlist();
    }

    // Apply restaurant filters

    if (typeof filterRestaurants === "function") {
        filterRestaurants();
    }

    // Update scroll effects

    handleScroll();

    console.log("🍔 Yumzy website initialized successfully!");

}


// Initialize after HTML loads

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeYumzy,
        { once: true }
    );

} else {

    initializeYumzy();

}

