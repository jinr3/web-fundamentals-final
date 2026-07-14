// --- 1. Sidebar Menu Logic ---
const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const sideMenu = document.getElementById("sideMenu");

// When the top hamburger is clicked, add the "open" class to slide it in
menuBtn.addEventListener("click", function() {
    sideMenu.classList.add("open");
});

// When the inside hamburger is clicked, remove the class to slide it out
closeBtn.addEventListener("click", function() {
    sideMenu.classList.remove("open");
});


// --- 2. Theme Toggle Logic (Dark/Light Mode) ---
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("change", function() {
    // If the switch is checked, add 'light-mode' to the body. If not, remove it.
    if (themeToggle.checked) {
        document.body.classList.add("light-mode");
    } else {
        document.body.classList.remove("light-mode");
    }
});


// --- 3. Game Data & Display Logic ---
const gameList = [
    { title: "Voidbreaker", image: "https://placehold.co/200x200/1a1a26/00d4ff?text=Voidbreaker" },
    { title: "Neon Phantom", image: "https://placehold.co/200x200/1a1a26/00d4ff?text=Neon" },
    { title: "Ironveil Tactics", image: "https://placehold.co/200x200/1a1a26/00d4ff?text=Ironveil" },
    { title: "Hollow Echoes", image: "https://placehold.co/200x200/1a1a26/00d4ff?text=Hollow" },
    { title: "Omega Strike", image: "https://placehold.co/200x200/1a1a26/00d4ff?text=Omega" },
    { title: "Stellar Drifters", image: "https://placehold.co/200x200/1a1a26/00d4ff?text=Stellar" }
];

const gameContainer = document.getElementById("gameContainer");

// Build the games on the screen
function displayGames() {
    gameContainer.innerHTML = ""; // Clear container
    
    gameList.forEach(function(game) {
        const cardHTML = `
            <div class="game-card">
                <img src="${game.image}" alt="${game.title}" class="game-image">
                <div class="game-info">
                    <h3 class="game-title">${game.title}</h3>
                </div>
            </div>
        `;
        gameContainer.innerHTML += cardHTML;
    });
}

// Run the function immediately when the page loads
displayGames();