// --- 1. Sidebar Menu Logic ---
const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const sideMenu = document.getElementById("sideMenu");

// Slide the menu open
menuBtn.addEventListener("click", function() {
    sideMenu.classList.add("open");
});

// Slide the menu closed
closeBtn.addEventListener("click", function() {
    sideMenu.classList.remove("open");
});


// --- 2. Theme Toggle Logic (Dark/Light Mode) ---
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("change", function() {
    // If the switch is checked, activate light mode. Otherwise, remove it.
    if (themeToggle.checked) {
        document.body.classList.add("light-mode");
    } else {
        document.body.classList.remove("light-mode");
    }
});


// --- 3. Our Game Data ---
// You and your friends can easily add more games to this list!
const gameList = [
    { title: "Voidbreaker", genre: "RPG", price: 29.99 },
    { title: "Neon Phantom", genre: "Shooter", price: 0.00 }, // 0.00 will display as "Free"
    { title: "Ironveil Tactics", genre: "Strategy", price: 19.99 },
    { title: "Hollow Echoes", genre: "Indie", price: 14.99 },
    { title: "Omega Strike", genre: "Shooter", price: 24.99 },
    { title: "Stellar Drifters", genre: "RPG", price: 49.99 }
];


// --- 4. Game Display & Filtering Logic ---
const gameContainer = document.getElementById("gameContainer");
const topSearch = document.getElementById("topSearch");

// The "Factory" function that builds the game cards on the screen
function displayGames(gamesToShow) {
    // Clear the container first
    gameContainer.innerHTML = ""; 
    
    // If a user searches for a game that doesn't exist, show a message
    if (gamesToShow.length === 0) {
        gameContainer.innerHTML = "<p style='grid-column: 1/-1; text-align: center; color: var(--text-muted);'>No games found matching your search.</p>";
        return; 
    }

    // Loop through the list and build each card
    gamesToShow.forEach(function(game) {
        
        // Check if the game is free or has a price
        let displayPrice = game.price === 0 ? "Free" : "$" + game.price;

        // Build the premium HTML structure for a single card
        const cardHTML = `
            <div class="game-card">
                <div class="card-image-wrapper">
                    <!-- Automatically generates a placeholder image based on the game's title -->
                    <img src="https://placehold.co/400x250/1E293B/0EA5E9?text=${game.title.replace(/ /g, '+')}" alt="${game.title}" class="game-image">
                    <span class="genre-badge">${game.genre}</span>
                </div>
                <div class="game-info">
                    <h3 class="game-title">${game.title}</h3>
                    <div class="game-bottom-row">
                        <span class="game-price">${displayPrice}</span>
                        <button class="card-btn">View Details</button>
                    </div>
                </div>
            </div>
        `;
        
        // Inject the card into the webpage
        gameContainer.innerHTML += cardHTML;
    });
}

// The function that runs when you type in the search bar
function filterGames() {
    // Get the text from the search bar and make it lowercase
    const searchText = topSearch.value.toLowerCase();
    
    // Create a new list containing only games that match the search text
    const filteredList = gameList.filter(function(game) {
        return game.title.toLowerCase().includes(searchText);
    });

    // Send the matching games to the display factory
    displayGames(filteredList);
}

// Tell the search bar to actively listen for typing
topSearch.addEventListener("input", filterGames);


// --- 5. Start the Page ---
// When the page first loads, instantly display all games
displayGames(gameList);