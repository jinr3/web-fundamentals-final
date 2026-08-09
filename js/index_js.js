// --- 1. Sidebar & Theme Logic ---
const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const sideMenu = document.getElementById("sideMenu");
const themeToggle = document.getElementById("themeToggle");
const body = document.body;

// Open/Close Sidebar
if (menuBtn) menuBtn.addEventListener("click", () => sideMenu.classList.add("open"));
if (closeBtn) closeBtn.addEventListener("click", () => sideMenu.classList.remove("open"));

// LocalStorage Theme logic
if (localStorage.getItem("theme") === "light") {
    body.classList.add("light-mode");
    if (themeToggle) themeToggle.checked = true;
}

if (themeToggle) {
    themeToggle.addEventListener("change", () => {
        if (themeToggle.checked) {
            body.classList.add("light-mode");
            localStorage.setItem("theme", "light");
        } else {
            body.classList.remove("light-mode");
            localStorage.setItem("theme", "dark");
        }
    });
}

// --- 2. Master Game Data Array ---
const gamesData = [
    {
        id: "black-myth",
        title: "Black Myth: Wukong",
        category: "Action RPG",
        price: 60.50,
        image: "black_myth_wukong_cover.jpg",
        heroImage: "black_myth_wukong_cover.jpg",
        isNew: true,
        desc: "An action RPG rooted in Chinese mythology. You shall set out as the Destined One to venture into the challenges and marvels ahead."
    },
    {
        id: "meccha-chameleon",
        title: "Meccha Chameleon",
        category: "Survival",
        price: 20.60,
        image: "meccha_chameleon_cover.png",
        heroImage: "meccha_chameleon_cover.png",
        isNew: true,
        desc: "The viral multiplayer hide-and-seek experience! Blend into your environment, complete tasks, and avoid the hunters."
    },
    {
        id: "shift-at-midnight",
        title: "Shift At Midnight",
        category: "Horror",
        price: 15.70,
        image: "shift_at_midnight_cover.jpg",
        heroImage: "shift_at_midnight_cover.jpg",
        isNew: true,
        desc: "A co-op horror game where you and your friends work the night shift at a remote gas station. Survive whatever comes out of the dark woods."
    },
    {
        id: "re4-remake",
        title: "Resident Evil 4 Remake",
        category: "Horror",
        price: 40.80,
        image: "resident_evil_4_cover.jpg",
        isNew: false,
        desc: "Survival is just the beginning. Leon S. Kennedy tracks the president's kidnapped daughter to a secluded European village."
    },
    {
        id: "elden-ring",
        title: "Elden Ring",
        category: "Action RPG",
        price: 60.50,
        image: "elden_ring_cover.jpg",
        isNew: false,
        desc: "Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring and become an Elden Lord in the Lands Between."
    },
    {
        id: "minecraft",
        title: "Minecraft",
        category: "Sandbox",
        price: 30.50,
        image: "minecraft_cover.avif",
        isNew: false,
        desc: "Explore infinite worlds and build everything from the simplest of homes to the grandest of castles."
    },
    {
        id: "subliminal",
        title: "Subliminal",
        category: "Horror",
        price: 20.50,
        image: "subliminal_cover.jpg",
        isNew: false,
        desc: "A psychological horror puzzle game on PC that is deeply inspired by liminal spaces and the popular urban legend of The Backrooms"
    },
    {
        id: "palworld",
        title: "Palworld",
        category: "Survival",
        price: 40.30,
        image: "palworld_cover.webp",
        isNew: false,
        desc: "Fight, farm, build and work alongside mysterious creatures called 'Pals' in this survival and crafting game!"
    }
];

// --- 3. Single Page Application (SPA) Logic ---
const gamesGrid = document.getElementById('gamesGrid');
const gameInfoWrapper = document.getElementById('gameInfoWrapper');

// Logic for index.html (Home Page)
if (gamesGrid) {
    const featuredContainer = document.getElementById('featuredContainer');
    const searchBar = document.getElementById('searchBar');
    const categoryFilter = document.getElementById('categoryFilter');
    const sortFilter = document.getElementById('sortFilter');
    
    // Hero Carousel Logic
    let currentFeature = 0;
    const newReleases = gamesData.filter(game => game.isNew);

    window.nextFeature = function() {
        currentFeature = (currentFeature + 1) % newReleases.length;
        renderFeatured();
    };

    window.prevFeature = function() {
        currentFeature = (currentFeature - 1 + newReleases.length) % newReleases.length;
        renderFeatured();
    };

    window.goToFeature = function(index) {
        currentFeature = index;
        renderFeatured();
    };

    function renderFeatured() {
        if (!featuredContainer) return;
        const game = newReleases[currentFeature];
        
        let dotsHTML = '';
        for (let i = 0; i < newReleases.length; i++) {
            dotsHTML += `<span class="dot ${i === currentFeature ? 'active' : ''}" onclick="goToFeature(${i})"></span>`;
        }

        featuredContainer.innerHTML = `
            <div class="hero-banner" style="background-image: url('images/${game.heroImage}');">
                <div class="hero-gradient"></div>
                <div class="hero-badge">NEW RELEASE</div>
                
                <button class="nav-arrow left-arrow" onclick="prevFeature()">‹</button>

                <div class="hero-content">
                    <h2 class="hero-title">${game.title}</h2>
                    <a href="pages/games.html?id=${game.id}" class="btn" style="width: fit-content;">View Game</a>
                </div>

                <button class="nav-arrow right-arrow" onclick="nextFeature()">›</button>

                <div class="hero-pagination">
                    ${dotsHTML}
                </div>
            </div>
        `;
    }

    // Render Catalogue
    function renderCatalogue(games) {
        gamesGrid.innerHTML = '';
        if (games.length === 0) {
            gamesGrid.innerHTML = '<p>No games match your criteria.</p>';
            return;
        }

        games.forEach(game => {
            const priceText = game.price === 0 ? "Free" : `$${game.price.toFixed(2)}`;
            gamesGrid.innerHTML += `
                <div class="game-card">
                    <img src="images/${game.image}" alt="${game.title}" class="game-img">
                    <div class="game-details">
                        <span class="game-category">${game.category}</span>
                        <h3 style="margin-bottom: 1rem;">${game.title}</h3>
                        <div class="game-footer">
                            <span class="price">${priceText}</span>
                            <a href="pages/games.html?id=${game.id}" class="btn">View</a>
                        </div>
                    </div>
                </div>
            `;
        });
    }

    // Filters
    function handleFilters() {
        let filtered = gamesData.filter(game => {
            const matchSearch = game.title.toLowerCase().includes(searchBar.value.toLowerCase());
            const matchCategory = categoryFilter.value === 'all' || game.category === categoryFilter.value;
            return matchSearch && matchCategory;
        });

        const sortValue = sortFilter.value;
        if (sortValue === 'price-asc') filtered.sort((a, b) => a.price - b.price);
        if (sortValue === 'price-desc') filtered.sort((a, b) => b.price - a.price);
        if (sortValue === 'name-asc') filtered.sort((a, b) => a.title.localeCompare(b.title));

        renderCatalogue(filtered);
    }

    searchBar.addEventListener('input', handleFilters);
    categoryFilter.addEventListener('change', handleFilters);
    sortFilter.addEventListener('change', handleFilters);

    // Initial Renders
    renderFeatured();
    renderCatalogue(gamesData);
}

// Logic for pages/games.html (Game Details & Reviews)
if (gameInfoWrapper) {
    const urlParams = new URLSearchParams(window.location.search);
    const gameId = urlParams.get('id');
    const currentGame = gamesData.find(g => g.id === gameId);

    if (currentGame) {
        const priceText = currentGame.price === 0 ? "Free" : `$${currentGame.price.toFixed(2)}`;
        
        gameInfoWrapper.innerHTML = `
            <div class="details-container">
                <div>
                    <img src="../images/${currentGame.image}" alt="${currentGame.title}" class="details-img">
                </div>
                <div class="details-info">
                    <span style="color: var(--accent); font-weight: bold; text-transform: uppercase;">${currentGame.category}</span>
                    <h1>${currentGame.title}</h1>
                    <p class="price" style="font-size: 2rem; margin-bottom: 1rem;">${priceText}</p>
                    <p class="details-desc">${currentGame.desc}</p>
                    <button class="btn" onclick="alert('Thank you! ${currentGame.title} has been added to your library.')" style="width: 100%; text-align: center; padding: 1rem;">Buy Now</button>
                </div>
            </div>
        `;

        // Interactive Review Module
        const reviewForm = document.getElementById('reviewForm');
        const reviewText = document.getElementById('reviewText');
        const charCount = document.getElementById('charCount');
        const errorMsg = document.getElementById('errorMsg');
        const reviewsList = document.getElementById('reviewsList');
        const MAX_CHARS = 200;
        const storageKey = `reviews_${gameId}`;

        reviewText.addEventListener('input', function() {
            if (reviewText.value.length > MAX_CHARS) {
                reviewText.value = reviewText.value.substring(0, MAX_CHARS);
            }
            const updatedLen = reviewText.value.length;
            charCount.textContent = `${updatedLen}/${MAX_CHARS} characters`;
            
            if (updatedLen >= MAX_CHARS) {
                charCount.classList.add('limit-reached');
            } else {
                charCount.classList.remove('limit-reached');
            }
        });

        reviewText.addEventListener('keydown', function(e) {
            if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                e.preventDefault();
                reviewForm.dispatchEvent(new Event('submit'));
            }
        });

        reviewForm.addEventListener('submit', function(e) {
            e.preventDefault(); 
            
            const selectedStar = document.querySelector('input[name="rating"]:checked');
            const textContent = reviewText.value.trim();

            if (!selectedStar || textContent === '') {
                errorMsg.style.display = 'block';
                return;
            }
            errorMsg.style.display = 'none';

            const newReview = {
                rating: selectedStar.value,
                text: textContent,
                date: new Date().toLocaleDateString()
            };

            let savedReviews = JSON.parse(localStorage.getItem(storageKey)) || [];
            savedReviews.push(newReview);
            localStorage.setItem(storageKey, JSON.stringify(savedReviews));

            renderReviews();
            reviewForm.reset();
            charCount.textContent = `0/${MAX_CHARS} characters`;
            charCount.classList.remove('limit-reached');
        });

function renderReviews() {
            reviewsList.innerHTML = '';
            let savedReviews = JSON.parse(localStorage.getItem(storageKey)) || [];
            
            if (savedReviews.length === 0) {
                savedReviews = [{ rating: 5, text: "Absolutely incredible experience.", date: "10/05/2026"}];
            }

            for (let i = savedReviews.length - 1; i >= 0; i--) {
                const review = savedReviews[i];
                let starsHTML = '';
                for(let s = 0; s < 5; s++) {
                    starsHTML += (s < review.rating) ? '★' : '☆';
                }

                const reviewEl = document.createElement('div');
                reviewEl.className = 'review-card';
                reviewEl.innerHTML = `
                    <div class="review-card-stars">
                        ${starsHTML} 
                        <span style="font-size: 0.8rem; color: var(--text-muted); float: right;">
                            ${review.date}
                            <button class="delete-btn" data-index="${i}" style="margin-left: 15px; background: none; border: none; color: var(--error-color); cursor: pointer; text-decoration: underline; font-family: inherit;">Delete</button>
                        </span>
                    </div>
                    <p>${review.text}</p>
                `;
                reviewsList.appendChild(reviewEl);
            }

            // Add click events to all the new delete buttons
            const deleteBtns = document.querySelectorAll('.delete-btn');
            deleteBtns.forEach(btn => {
                btn.addEventListener('click', function() {
                    const indexToRemove = this.getAttribute('data-index');
                    let currentReviews = JSON.parse(localStorage.getItem(storageKey)) || [];
                    currentReviews.splice(indexToRemove, 1); // Remove the selected review
                    localStorage.setItem(storageKey, JSON.stringify(currentReviews)); // Save the updated array
                    renderReviews(); // Instantly refresh the reviews list
                });
            });
        }
        renderReviews();

    } else {
        gameInfoWrapper.innerHTML = '<h2>Game not found. Please return to the home page.</h2>';
    }
}