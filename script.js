// --- DATA SOURCE (Backend will eventually serve this via API) ---
const products = [
    { id: 1, name: "Berry Bliss", price: 1800, category: "Lip Gloss", platform: "RBS Store", image: "Berry Bliss.jpeg", description: "Rich berry-toned lip gloss with a glossy finish and fruity scent.", writeup: "Indulge in the luxurious Berry Bliss lip gloss, a rich berry-toned formula that delivers a stunning glossy finish. Infused with fruity notes, this gloss provides long-lasting color and a beautiful shine that keeps your lips looking radiant all day.", phone: "080-7777-8888" },
    { id: 2, name: "Bubble Gum Pop", price: 1900, category: "Lip Gloss", platform: "RBS Store", image: "Bubble Gum pop.jpeg", description: "Playful bubblegum pink lip gloss with a plumping effect.", writeup: "Experience the playful charm of Bubble Gum Pop! This vibrant bubblegum pink gloss not only delivers a fun pop of color but also features a gentle plumping effect to enhance your lip's natural fullness. Perfect for those who love a youthful, energetic look.", phone: "081-8888-9999" },
    { id: 3, name: "Chocokiss", price: 2100, category: "Lip Gloss", platform: "RBS Store", image: "Chocokiss.jpeg", description: "Deep chocolate-brown lip gloss for a sophisticated look.", writeup: "Step into sophistication with Chocokiss, a deep chocolate-brown lip gloss designed for the refined beauty lover. This elegant shade combines richness with versatility, making it the perfect complement to any makeup look. Timeless, elegant, and undeniably luxurious.", phone: "070-6666-7777" },
    { id: 4, name: "Davis Lipliner", price: 1500, category: "Makeup", platform: "RBS Store", image: "Davis Lipliner.jpeg", description: "Precision lipliner in versatile brown-red shade that complements any lip gloss.", writeup: "Davis Lipliner brings precision to your lip game with its versatile brown-red shade that complements virtually any lip gloss. With a smooth, creamy formula, this lipliner glides effortlessly to create defined, perfectly-shaped lips that last all day.", phone: "090-4444-5555" },
    { id: 5, name: "Lipbrush", price: 800, category: "Accessories", platform: "RBS Store", image: "Lipbrush.jpeg", description: "Soft-bristled lipbrush for perfect lip application every time.", writeup: "Achieve flawless lip application every single time with our premium Lipbrush. Featuring soft, densely-packed bristles, this brush ensures even color distribution and precise edges. A must-have tool for makeup enthusiasts who demand perfection.", phone: "080-5555-6666" },
    { id: 6, name: "Lipcare Kit 1", price: 2500, category: "Skincare", platform: "RBS Store", image: "Lipcare Kit 1.jpeg", description: "Complete lip care set with balm, scrub, and moisturizer.", writeup: "Transform your lip care routine with Lipcare Kit 1, a complete system designed for beautiful, healthy lips. This kit includes a nourishing balm, gentle scrub for exfoliation, and a hydrating moisturizer—everything your lips need to stay soft, smooth, and kissable.", phone: "081-1111-2222" },
    { id: 7, name: "Lipcare Kit 2", price: 3000, category:"Skincare" , platform:"RBS Store" , image:"Lip care kit 3.jpeg", description: "Premium lip care bundle with hydrating masks and treatments.", writeup: "Experience luxury lip care with Lipcare Kit 2, our premium collection featuring advanced hydrating masks and specialized treatments. Each product is carefully formulated to restore moisture, improve texture, and provide intense nourishment for visibly healthier, more radiant lips.", phone: "070-3333-4444" },
    { id: 8, name: "Lipcare Kit 3", price: 3500, category: "Skincare", platform: "RBS Store", image: "Lipcare Kit 3.jpeg", description: "Deluxe lip care collection with organic ingredients and essentials oils.", writeup: "The ultimate in lip luxury, Lipcare Kit 3 is our deluxe collection infused with organic ingredients and premium essential oils. This comprehensive system works together to deeply nourish, protect, and revitalize your lips, leaving them soft, supple, and naturally beautiful.", phone: "090-2222-3333" },
    { id: 9, name: "Soft Touch Lipliner", price: 1400, category: "Makeup", platform: "RBS Store", image: "Soft Touch Lipliner.jpeg", description: "Creamy, smooth-gliding lipliner in soft nude shade for natural definition.", writeup: "Define your lips with grace using Soft Touch Lipliner in a beautiful soft nude shade. The creamy, smooth formula glides effortlessly without tugging or skipping, providing natural-looking definition that enhances your lip shape while maintaining a soft, wearable appearance.", phone: "080-9999-1111" },
    { id: 10, name: "Squeeze Tube", price: 900, category: "Accessories", platform: "RBS Store", image: "Squeeze Tube .jpeg", description: "Convenient squeeze tube for gloss, balm, or lip treatment application.", writeup: "Meet your new essential accessory! The Squeeze Tube is the convenient, portable solution for applying your favorite lip gloss, balm, or treatment on-the-go. Choose your preferred color and enjoy precise, mess-free application whenever you need it.", phone: "081-2222-3333", colors: ["Clear", "Pink", "Purple", "White"] },
    { id: 11, name: "Vanilla Rum", price: 2200, category: "Lip Gloss", platform: "RBS Store", image: "Vanilla Rum.jpeg", description: "Luxurious lip gloss with warm vanilla and rum undertones.", writeup: "Treat yourself to luxury with Vanilla Rum, a sophisticated lip gloss combining warm vanilla with subtle rum undertones. This indulgent formula delivers a rich, intoxicating scent paired with a radiant, long-lasting finish—pure elegance in every application.", phone: "070-8888-9999" },
    { id: 12, name: "Lip Scrub", price: 1600, category: "Skincare", platform: "RBS Store", image:"Lip Scrub.jpeg" , description:"Gentle lip scrub with natural exfoliants for smooth, soft lips.", writeup:"Reveal soft, smooth lips with our Lip Scrub, formulated with natural exfoliants that gently remove dead skin. This carefully-crafted scrub revitalizes your lips while maintaining their natural moisture, leaving them refreshed, renewed, and ready to show off your favorite lip color.", phone:"090-6666-7777" },
];

// --- CART LOGIC ---
let cart = JSON.parse(localStorage.getItem('gtg-cart')) || [];

function updateCartCount() {
    const countElements = document.querySelectorAll('#cart-count');
    countElements.forEach(el => el.innerText = cart.length);
}

function addToCart(id) {
    // Handle both ID (number) and direct object passing (if legacy code calls it differently)
    let product;
    if (typeof id === 'object') {
        // Legacy support if passed as object
        cart.push(id);
    } else {
        product = products.find(p => p.id === id);
        if (!product) return;
        cart.push({ name: product.name, price: product.price, image: product.image, id: product.id });
    }
    
    localStorage.setItem('gtg-cart', JSON.stringify(cart));
    updateCartCount();
    
    // Dispatch event for other listeners (like the sidebar UI)
    window.dispatchEvent(new Event('cartUpdated'));
    
    // Show feedback (Toast)
    showToast("Item added to cart");
}

function removeFromCart(index) {
    cart.splice(index, 1);
    localStorage.setItem('gtg-cart', JSON.stringify(cart));
    updateCartCount();
    window.dispatchEvent(new Event('cartUpdated'));
}

function clearCart() {
    cart = [];
    localStorage.setItem('gtg-cart', JSON.stringify(cart));
    updateCartCount();
    window.dispatchEvent(new Event('cartUpdated'));
}

// --- UI UTILITIES ---
function toggleMobileMenu() {
    const menu = document.getElementById('mobile-menu');
    if (menu) menu.classList.toggle('hidden');
}

function showToast(message, type = 'default') {
    // Simple toast implementation
    const toast = document.createElement('div');
    let bgClass = "bg-gray-900";
    if (type === 'error') bgClass = "bg-red-600";

    toast.className = `fixed bottom-4 right-4 ${bgClass} text-white px-6 py-3 rounded-lg shadow-xl z-[200] animate-bounce`;
    toast.innerText = message;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 3000);
}

// --- INITIALIZATION ---
document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();
    lucide.createIcons();

    // Mobile Menu Listener
    const btn = document.getElementById('mobile-menu-btn');
    if(btn) btn.addEventListener('click', toggleMobileMenu);
});

// --- SHARED MODAL LOGIC (Used in Index and Store) ---
let currentModalItem = {};
let selectedColor = null;

function openModal(id) {
    const product = products.find(p => p.id === id);
    if (!product) return;

    currentModalItem = product;
    selectedColor = product.colors ? product.colors[0] : null;
    
    const titleEl = document.getElementById('modal-title');
    if(titleEl) {
        titleEl.innerText = product.name;
        document.getElementById('modal-category').innerText = `${product.category} > ${product.platform}`;
        document.getElementById('modal-desc').innerText = product.writeup || product.description || "No description provided.";
        document.getElementById('modal-phone').innerText = product.phone || "Contact not available";
        document.getElementById('modal-price').innerText = `₦${product.price.toLocaleString()}`;
        
        // Simple image set for now
        const track = document.getElementById('modal-slider-track');
        if(track) {
            track.innerHTML = `<div class="w-full h-full shrink-0 flex items-center justify-center bg-white"><img src="${product.image}" alt="${product.name}" class="max-w-full max-h-full object-contain"></div>`;
        }

        // Handle color selection if product has colors
        const colorSection = document.getElementById('modal-color-section');
        if (product.colors && product.colors.length > 0 && colorSection) {
            colorSection.innerHTML = `
                <div class="mb-6">
                    <h3 class="text-sm font-bold text-gray-900 uppercase mb-3">Select Color</h3>
                    <div class="flex gap-3 flex-wrap">
                        ${product.colors.map((color, idx) => `
                            <button onclick="selectColor('${color}')" class="color-option px-4 py-2 rounded-lg border-2 transition ${idx === 0 ? 'border-pink-600 bg-pink-50' : 'border-gray-200 hover:border-pink-300'}" data-color="${color}">
                                ${color}
                            </button>
                        `).join('')}
                    </div>
                </div>
            `;
            colorSection.classList.remove('hidden');
        } else if (colorSection) {
            colorSection.classList.add('hidden');
        }

        document.getElementById('product-modal').classList.remove('hidden');
    }
}

function selectColor(color) {
    selectedColor = color;
    // Update button styles
    document.querySelectorAll('.color-option').forEach(btn => {
        if (btn.dataset.color === color) {
            btn.classList.add('border-pink-600', 'bg-pink-50');
            btn.classList.remove('border-gray-200');
        } else {
            btn.classList.remove('border-pink-600', 'bg-pink-50');
            btn.classList.add('border-gray-200');
        }
    });
}

function closeModal() {
    const modal = document.getElementById('product-modal');
    if(modal) modal.classList.add('hidden');
}

function modalAddToCart() {
    if (currentModalItem && currentModalItem.id) {
        const cartItem = { name: currentModalItem.name, price: currentModalItem.price, image: currentModalItem.image, id: currentModalItem.id };
        if (currentModalItem.colors && selectedColor) {
            cartItem.color = selectedColor;
        }
        cart.push(cartItem);
        localStorage.setItem('gtg-cart', JSON.stringify(cart));
        updateCartCount();
        window.dispatchEvent(new Event('cartUpdated'));
        showToast("Item added to cart");
        closeModal();
    }
}