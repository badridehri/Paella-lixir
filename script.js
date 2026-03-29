// Menu Data
const menuItems = [
    {
        id: 1,
        name: "Paella Royale",
        description: "Riz safrané, fruits de mer, poulet, chorizo, légumes frais",
        price: 3000,
        category: "paella",
        image: "http://static.photos/food/640x360/10"
    },
    {
        id: 2,
        name: "Paella aux Fruits de Mer",
        description: "Crevettes, moules, calamars, palourdes sur riz parfumé",
        price: 2800,
        category: "paella",
        image: "http://static.photos/seafood/640x360/11"
    },
    {
        id: 3,
        name: "Paella Végétarienne",
        description: "Légumes de saison, champignons, poivrons, artichauts",
        price: 2200,
        category: "paella",
        image: "http://static.photos/food/640x360/12"
    },
    {
        id: 4,
        name: "Soupe de Poisson",
        description: "Soupe traditionnelle aux poissons frais, rouille et croûtons",
        price: 1200,
        category: "soupes",
        image: "http://static.photos/food/640x360/13"
    },
    {
        id: 5,
        name: "Soupe de Lentilles Crevettes",
        description: "Lentilles vertes, crevettes, épices douces",
        price: 1500,
        category: "soupes",
        image: "http://static.photos/food/640x360/14"
    },
    {
        id: 6,
        name: "Salade de Poulpe",
        description: "Poulpe mariné, oignons rouges, poivrons, olives",
        price: 1800,
        category: "salades",
        image: "http://static.photos/food/640x360/15"
    },
    {
        id: 7,
        name: "Salade César aux Crevettes",
        description: "Crevettes grillées, parmesan, croûtons, sauce césar maison",
        price: 2000,
        category: "salades",
        image: "http://static.photos/food/640x360/16"
    },
    {
        id: 8,
        name: "Bourek aux Fruits de Mer",
        description: "Feuilleté farci aux fruits de mer et béchamel",
        price: 800,
        category: "boureks",
        image: "http://static.photos/food/640x360/17"
    },
    {
        id: 9,
        name: "Bourek à la viande",
        description: "Viande hachée, oignons, persil, épices",
        price: 600,
        category: "boureks",
        image: "http://static.photos/food/640x360/18"
    },
    {
        id: 10,
        name: "Crème Catalane",
        description: "Crème vanillée caramélisée, zestes de citron",
        price: 600,
        category: "desserts",
        image: "http://static.photos/food/640x360/19"
    },
    {
        id: 11,
        name: "Gâteau au yaourt maritime",
        description: "Yaourt, citron, fruits rouges coulis",
        price: 500,
        category: "desserts",
        image: "http://static.photos/food/640x360/20"
    },
    {
        id: 12,
        name: "Jus d'Orange Frais",
        description: "Pressé à la commande",
        price: 400,
        category: "boissons",
        image: "http://static.photos/drink/640x360/21"
    },
    {
        id: 13,
        name: "Citronnade Maison",
        description: "Citrons frais, menthe, sucre de canne",
        price: 350,
        category: "boissons",
        image: "http://static.photos/drink/640x360/22"
    },
    {
        id: 14,
        name: "Thé à la Menthe",
        description: "Thé vert, menthe fraîche, pignons de pin",
        price: 300,
        category: "boissons",
        image: "http://static.photos/drink/640x360/23"
    }
];

// Reviews Data
let reviews = [
    {
        id: 1,
        name: "Amine K.",
        rating: 5,
        text: "La meilleure paella d'Alger ! Authentique et généreuse. Service impeccable.",
        date: "2026-01-15"
    },
    {
        id: 2,
        name: "Sarah B.",
        rating: 5,
        text: "Ambiance chaleureuse et fruits de mer ultra frais. Je recommande la soupe de poisson.",
        date: "2026-01-10"
    },
    {
        id: 3,
        name: "Karim M.",
        rating: 4,
        text: "Très bon rapport qualité-prix. Réservation facile en ligne. À refaire !",
        date: "2026-01-05"
    }
];

// Cart State
let cart = [];

// Gallery Images
const galleryImages = [
    "http://static.photos/food/640x640/1",
    "http://static.photos/seafood/320x320/2",
    "http://static.photos/restaurant/320x320/3",
    "http://static.photos/kitchen/320x320/4",
    "http://static.photos/drink/320x320/5"
];

let currentImageIndex = 0;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    renderMenu('all');
    renderReviews();
    initScrollAnimations();
    
    // Set today's date as min for reservation
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('res-date').min = today;
});

// Menu Functions
function renderMenu(category) {
    const grid = document.getElementById('menu-grid');
    const filtered = category === 'all' ? menuItems : menuItems.filter(item => item.category === category);
    
    grid.innerHTML = filtered.map(item => `
        <div class="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 group fade-in-up">
            <div class="relative overflow-hidden h-48">
                <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover transform group-hover:scale-110 transition duration-500">
                <div class="absolute top-4 right-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full font-bold text-paella-orange">
                    ${item.price} DA
                </div>
            </div>
            <div class="p-6">
                <h3 class="font-serif text-xl font-bold text-gray-900 mb-2">${item.name}</h3>
                <p class="text-gray-600 mb-4 text-sm">${item.description}</p>
                <div class="flex gap-2">
                    <button onclick="addToCart(${item.id})" class="flex-1 bg-paella-orange text-white py-2 rounded-lg font-medium hover:bg-paella-red transition flex items-center justify-center gap-2">
                        <i data-lucide="plus" class="w-4 h-4"></i>
                        Ajouter
                    </button>
                    <button onclick="openReservationModal('emporter')" class="px-4 py-2 border border-paella-orange text-paella-orange rounded-lg hover:bg-paella-orange hover:text-white transition">
                        <i data-lucide="shopping-bag" class="w-4 h-4"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
    
    // Re-initialize icons for new content
    lucide.createIcons();
}

function filterMenu(category) {
    // Update buttons
    document.querySelectorAll('.menu-category').forEach(btn => {
        if (btn.dataset.category === category) {
            btn.classList.add('active', 'bg-paella-orange', 'text-white');
            btn.classList.remove('text-paella-orange');
        } else {
            btn.classList.remove('active', 'bg-paella-orange', 'text-white');
            btn.classList.add('text-paella-orange');
        }
    });
    
    renderMenu(category);
}

// Cart Functions
function addToCart(itemId) {
    const item = menuItems.find(i => i.id === itemId);
    const existing = cart.find(i => i.id === itemId);
    
    if (existing) {
        existing.quantity++;
    } else {
        cart.push({ ...item, quantity: 1 });
    }
    
    updateCartUI();
    showToast(`${item.name} ajouté au panier`);
    
    // Open cart on mobile after adding
    if (window.innerWidth < 768) {
        setTimeout(() => {
            document.getElementById('cart-sidebar').classList.remove('hidden');
            document.getElementById('cart-panel').classList.remove('translate-x-full');
        }, 300);
    }
}

function removeFromCart(itemId) {
    cart = cart.filter(i => i.id !== itemId);
    updateCartUI();
}

function updateQuantity(itemId, delta) {
    const item = cart.find(i => i.id === itemId);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(itemId);
        } else {
            updateCartUI();
        }
    }
}

function updateCartUI() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const countBadge = document.getElementById('cart-count');
    
    if (count > 0) {
        countBadge.textContent = count;
        countBadge.classList.remove('hidden');
    } else {
        countBadge.classList.add('hidden');
    }
    
    const cartItems = document.getElementById('cart-items');
    if (cart.length === 0) {
        cartItems.innerHTML = '<p class="text-gray-500 text-center py-8">Votre panier est vide</p>';
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="flex gap-4 bg-gray-50 p-4 rounded-lg">
                <img src="${item.image}" alt="${item.name}" class="w-20 h-20 object-cover rounded-lg">
                <div class="flex-1">
                    <h4 class="font-semibold text-gray-900">${item.name}</h4>
                    <p class="text-paella-orange font-bold">${item.price} DA</p>
                    <div class="flex items-center gap-2 mt-2">
                        <button onclick="updateQuantity(${item.id}, -1)" class="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300">
                            <i data-lucide="minus" class="w-3 h-3"></i>
                        </button>
                        <span class="w-8 text-center font-medium">${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, 1)" class="w-6 h-6 rounded-full bg-gray-200 flex items-center justify-center hover:bg-gray-300">
                            <i data-lucide="plus" class="w-3 h-3"></i>
                        </button>
                        <button onclick="removeFromCart(${item.id})" class="ml-auto text-red-500 hover:text-red-700">
                            <i data-lucide="trash-2" class="w-4 h-4"></i>
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    document.getElementById('cart-total').textContent = total.toLocaleString() + ' DA';
    
    lucide.createIcons();
}

function toggleCart() {
    const sidebar = document.getElementById('cart-sidebar');
    const panel = document.getElementById('cart-panel');
    
    if (sidebar.classList.contains('hidden')) {
        sidebar.classList.remove('hidden');
        setTimeout(() => {
            panel.classList.remove('translate-x-full');
        }, 10);
    } else {
        panel.classList.add('translate-x-full');
        setTimeout(() => {
            sidebar.classList.add('hidden');
        }, 300);
    }
}

function checkout() {
    if (cart.length === 0) {
        showToast('Votre panier est vide');
        return;
    }
    
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const message = `Nouvelle commande à emporter:\n${cart.map(item => `${item.name} x${item.quantity}`).join('\n')}\n\nTotal: ${total} DA`;
    
    // Simulate order submission
    showToast('Commande envoyée ! Nous vous contacterons pour confirmation.');
    cart = [];
    updateCartUI();
    toggleCart();
    
    // Open reservation modal for pickup time
    setTimeout(() => {
        openReservationModal('emporter');
    }, 1000);
}

// Reservation Functions
function openReservationModal(type = 'sur-place') {
    document.getElementById('reservation-modal').classList.remove('hidden');
    if (type) setReservationType(type);
}

function closeReservationModal() {
    document.getElementById('reservation-modal').classList.add('hidden');
    document.getElementById('reservation-form').reset();
    document.getElementById('res-guests').value = 2;
    setRating(5);
}

function setReservationType(type) {
    document.getElementById('reservation-type').value = type;
    
    const btnSurPlace = document.getElementById('btn-sur-place');
    const btnEmporter = document.getElementById('btn-emporter');
    
    if (type === 'sur-place') {
        btnSurPlace.classList.add('bg-paella-orange', 'text-white', 'border-paella-orange');
        btnSurPlace.classList.remove('border-gray-300', 'text-gray-600');
        btnEmporter.classList.remove('bg-paella-orange', 'text-white', 'border-paella-orange');
        btnEmporter.classList.add('border-gray-300', 'text-gray-600');
    } else {
        btnEmporter.classList.add('bg-paella-orange', 'text-white', 'border-paella-orange');
        btnEmporter.classList.remove('border-gray-300', 'text-gray-600');
        btnSurPlace.classList.remove('bg-paella-orange', 'text-white', 'border-paella-orange');
        btnSurPlace.classList.add('border-gray-300', 'text-gray-600');
    }
}

function adjustGuests(delta) {
    const input = document.getElementById('res-guests');
    const newValue = parseInt(input.value) + delta;
    if (newValue >= 1 && newValue <= 20) {
        input.value = newValue;
    }
}

function submitReservation(e) {
    e.preventDefault();
    
    const loader = document.getElementById('res-loader');
    const btn = document.getElementById('submit-reservation');
    const btnText = btn.querySelector('span');
    
    // Show loader
    loader.classList.remove('hidden');
    btnText.textContent = 'Traitement...';
    btn.disabled = true;
    
    // Get form data
    const type = document.getElementById('reservation-type').value;
    const name = document.getElementById('res-name').value;
    const phone = document.getElementById('res-phone').value;
    const date = document.getElementById('res-date').value;
    const time = document.getElementById('res-time').value;
    const guests = document.getElementById('res-guests').value;
    
    // Create reservation object
    const reservation = {
        id: Date.now(),
        type,
        name,
        phone,
        date,
        time,
        guests: parseInt(guests),
        status: 'pending',
        createdAt: new Date().toISOString(),
        notes: ''
    };
    
    // Save to localStorage
    const existing = JSON.parse(localStorage.getItem('paella_reservations') || '[]');
    existing.push(reservation);
    localStorage.setItem('paella_reservations', JSON.stringify(existing));
    
    // Simulate API call
    setTimeout(() => {
        loader.classList.add('hidden');
        btnText.textContent = 'Confirmer la réservation';
        btn.disabled = false;
        
        closeReservationModal();
        showToast(`Réservation ${type === 'emporter' ? 'pour emporter' : 'sur place'} enregistrée !`);
        
        console.log('Reservation saved:', reservation);
    }, 1500);
}

// Reviews Functions
function renderReviews() {
    const container = document.getElementById('reviews-container');
    container.innerHTML = reviews.map(review => `
        <div class="bg-gray-50 rounded-xl p-6 shadow-sm hover:shadow-md transition">
            <div class="flex items-center gap-1 mb-3">
                ${Array(5).fill(0).map((_, i) => `
                    <i data-lucide="star" class="w-4 h-4 ${i < review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}"></i>
                `).join('')}
                <span class="ml-2 text-sm text-gray-500">${review.date}</span>
            </div>
            <p class="text-gray-700 mb-4 italic">"${review.text}"</p>
            <div class="flex items-center gap-3">
                <div class="w-10 h-10 bg-paella-orange/10 rounded-full flex items-center justify-center text-paella-orange font-bold">
                    ${review.name.charAt(0)}
                </div>
                <span class="font-semibold text-gray-900">${review.name}</span>
            </div>
        </div>
    `).join('');
    
    lucide.createIcons();
}

let currentRating = 5;

function setRating(rating) {
    currentRating = rating;
    document.getElementById('rating-value').value = rating;
    
    const stars = document.querySelectorAll('.star-btn');
    stars.forEach((btn, index) => {
        if (index < rating) {
            btn.classList.remove('text-gray-300');
            btn.classList.add('text-yellow-400');
        } else {
            btn.classList.add('text-gray-300');
            btn.classList.remove('text-yellow-400');
        }
    });
}

function submitReview(e) {
    e.preventDefault();
    
    const name = document.getElementById('reviewer-name').value;
    const text = document.getElementById('review-text').value;
    const rating = parseInt(document.getElementById('rating-value').value);
    
    const newReview = {
        id: reviews.length + 1,
        name,
        rating,
        text,
        date: new Date().toISOString().split('T')[0]
    };
    
    reviews.unshift(newReview);
    renderReviews();
    
    // Reset form
    document.getElementById('review-form').reset();
    setRating(5);
    
    showToast('Merci pour votre avis ! Il sera publié après modération.');
}

// Gallery Functions
function openLightbox(index) {
    currentImageIndex = index;
    const lightbox = document.getElementById('lightbox');
    const img = document.getElementById('lightbox-img');
    
    img.src = galleryImages[index];
    lightbox.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeLightbox() {
    document.getElementById('lightbox').classList.add('hidden');
    document.body.style.overflow = '';
}

function changeImage(direction) {
    currentImageIndex += direction;
    if (currentImageIndex < 0) currentImageIndex = galleryImages.length - 1;
    if (currentImageIndex >= galleryImages.length) currentImageIndex = 0;
    
    document.getElementById('lightbox-img').src = galleryImages[currentImageIndex];
}

// Mobile Menu
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    menu.classList.toggle('hidden');
}

// Scroll Animations
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                entry.target.style.opacity = '1';
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('section h2, section p, .menu-category').forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
    
    // Navbar scroll effect
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('shadow-md');
        } else {
            navbar.classList.remove('shadow-md');
        }
    });
}

// Toast Notification
function showToast(message) {
    const toast = document.getElementById('toast');
    document.getElementById('toast-message').textContent = message;
    
    toast.classList.remove('translate-y-20', 'opacity-0');
    
    setTimeout(() => {
        toast.classList.add('translate-y-20', 'opacity-0');
    }, 3000);
}

// Close modals on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeReservationModal();
        closeLightbox();
        if (!document.getElementById('cart-sidebar').classList.contains('hidden')) {
            toggleCart();
        }
    }
});