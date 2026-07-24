// --- 1. Sidebar & Theme Logic ---
const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const sideMenu = document.getElementById("sideMenu");
const themeToggle = document.getElementById("themeToggle");

menuBtn.addEventListener("click", () => sideMenu.classList.add("open"));
closeBtn.addEventListener("click", () => sideMenu.classList.remove("open"));

themeToggle.addEventListener("change", () => {
    if (themeToggle.checked) document.body.classList.add("light-mode");
    else document.body.classList.remove("light-mode");
});


// --- 2. Game Data ---
// Array of games for the top slider
const featuredGames = [
    {
        title: "Dragon Age™: Origins - Ultimate",
        badge: "CLASSIC",
        discount: "-60%",
        oldPrice: "$19.99",
        newPrice: "$7.99",
        rating: "4.5",
        reviews: "3726 reviews",
        mainImage: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1000&auto=format&fit=crop"
    },
    {
        title: "Neon Phantom: Overdrive",
        badge: "NEW RELEASE",
        discount: "-20%",
        oldPrice: "$59.99",
        newPrice: "$47.99",
        rating: "4.8",
        reviews: "1.2k reviews",
        mainImage: "https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?q=80&w=1000&auto=format&fit=crop"
    },
    {
        title: "Stellar Drifters",
        badge: "TRENDING",
        discount: "-40%",
        oldPrice: "$39.99",
        newPrice: "$23.99",
        rating: "4.9",
        reviews: "8.5k reviews",
        mainImage: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=1000&auto=format&fit=crop"
    }
];

// Expanded game list (Now with Review Stats for the Modal!)
const gameList = [
    { title: "Neon Phantom", genre: "FPS", price: 23.99, description: "A fast-paced cyberpunk shooter set in neon-soaked arenas.", rating: "4.8", posReviews: "12,450", negReviews: "340" },
    { title: "Omega Strike", genre: "FPS", price: 20.00, description: "Intense team-based tactical combat in futuristic space stations.", rating: "4.5", posReviews: "8,200", negReviews: "950" },
    { title: "Apex Protocol", genre: "FPS", price: 13.50, description: "Hunt or be hunted in this high-stakes extraction shooter.", rating: "4.0", posReviews: "3,100", negReviews: "1,200" },
    
    { title: "Against the Storm", genre: "RPG", price: 8.99, description: "Fantasy, Strategy, Management, City builder.", rating: "4.6", posReviews: "9,050", negReviews: "420" },
    { title: "Skyrim Anniversary", genre: "RPG", price: 16.49, description: "Open World, RPG, Dragons, Magic.", rating: "4.9", posReviews: "350k+", negReviews: "12k" },
    { title: "Hollow Echoes", genre: "RPG", price: 13.99, description: "Uncover the mysteries of a hauntingly beautiful cavern system.", rating: "4.4", posReviews: "4,600", negReviews: "530" },
    
    { title: "Colony Builder", genre: "Simulation", price: 16.99, description: "Manage resources and survive on a harsh alien planet.", rating: "4.2", posReviews: "5,100", negReviews: "890" },
    { title: "Aero Flight", genre: "Simulation", price: 53.99, description: "The most realistic civilian flight simulator ever created.", rating: "4.7", posReviews: "18,200", negReviews: "1,100" }
];


// --- 3. Rendering Logic ---
let currentFeature = 0;

window.nextFeature = function() {
    currentFeature = (currentFeature + 1) % featuredGames.length;
    renderFeatured();
};

window.prevFeature = function() {
    currentFeature = (currentFeature - 1 + featuredGames.length) % featuredGames.length;
    renderFeatured();
};

window.goToFeature = function(index) {
    currentFeature = index;
    renderFeatured();
};

// Build the Featured Carousel
function renderFeatured() {
    const container = document.getElementById("featuredContainer");
    const game = featuredGames[currentFeature];
    
    let dotsHTML = '';
    for (let i = 0; i < featuredGames.length; i++) {
        dotsHTML += `<span class="dot ${i === currentFeature ? 'active' : ''}" onclick="goToFeature(${i})"></span>`;
    }

    container.innerHTML = `
        <div class="hero-banner" style="background-image: url('${game.mainImage}');">
            <div class="hero-gradient"></div>
            <div class="hero-badge">${game.badge}</div>
            
            <button class="nav-arrow left-arrow" onclick="prevFeature()">‹</button>

            <div class="hero-content">
                <h2 class="hero-title">${game.title}</h2>
                <div class="hero-meta">
                    <span class="hero-rating" style="color: var(--accent);">★ ${game.rating}</span>
                    <span class="hero-reviews">${game.reviews}</span>
                </div>
                
                <div class="pricing-block">
                    <span class="discount-tag">${game.discount}</span>
                    <div class="price-stack">
                        <span class="old-price">${game.oldPrice}</span>
                        <span class="new-price">${game.newPrice}</span>
                    </div>
                    <button class="icon-btn">♡</button>
                    <button class="cart-btn">🛒 Add to cart</button>
                </div>
            </div>

            <button class="nav-arrow right-arrow" onclick="nextFeature()">›</button>

            <div class="hero-pagination">
                ${dotsHTML}
            </div>
        </div>
    `;
}

// Render the Bottom Categories
function renderCategory(genre, containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    container.innerHTML = ""; 

    const filtered = gameList.filter(g => g.genre === genre);

    filtered.forEach(game => {
        const displayPrice = game.price === 0 ? "Free" : "$" + game.price.toFixed(2);
        
        const cardHTML = `
            <div class="game-card">
                <div class="card-image-wrapper">
                    <img src="https://placehold.co/400x250/1E293B/0EA5E9?text=${game.title.replace(/ /g, '+')}" alt="${game.title}" class="game-image">
                    <span class="genre-badge">${game.genre}</span>
                </div>
                <div class="game-info">
                    <h3 class="game-title">${game.title}</h3>
                    <div class="game-bottom-row">
                        <span class="game-price">${displayPrice}</span>
                        <button class="card-btn" onclick="openModal('${game.title}')">View</button>
                    </div>
                </div>
            </div>
        `;
        container.innerHTML += cardHTML;
    });
}


// --- 4. MODAL POP-UP LOGIC ---
window.openModal = function(gameTitle) {
    const game = gameList.find(g => g.title === gameTitle);
    if(!game) return;

    // Inject data into the modal elements
    document.getElementById("modalTitle").innerText = game.title;
    document.getElementById("modalGenre").innerText = game.genre;
    document.getElementById("modalDesc").innerText = game.description;
    document.getElementById("modalRating").innerText = `★ ${game.rating}`;
    document.getElementById("modalPos").innerText = game.posReviews;
    document.getElementById("modalNeg").innerText = game.negReviews;
    document.getElementById("modalPrice").innerText = game.price === 0 ? "Free" : "$" + game.price.toFixed(2);
    document.getElementById("modalImage").src = `https://placehold.co/600x400/1E293B/0EA5E9?text=${game.title.replace(/ /g, '+')}`;

    // Display the modal
    document.getElementById("gameModal").classList.add("active");
};

window.closeModal = function() {
    document.getElementById("gameModal").classList.remove("active");
};

// Listeners to close the modal
document.getElementById("closeModalBtn").addEventListener("click", closeModal);
window.addEventListener("click", function(event) {
    if (event.target === document.getElementById("gameModal")) {
        closeModal();
    }
});


// --- 5. Initialize Page ---
renderFeatured();
renderCategory("FPS", "fpsContainer"); 
renderCategory("RPG", "rpgContainer");
renderCategory("Simulation", "simContainer");