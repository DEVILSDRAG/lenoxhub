// Quotes
const quotes = [
    "You got this!",
    "Keep pushing!",
    "Every step counts.",
    "Success starts with the first step.",
    "Don't give up now!",
    "Believe in yourself!",
    "Stay focused, stay strong.",
    "You're closer than you think."
];

// Rare characters
const ethan = "💀 Ethan appears: “Bro… keep going, I guess.”";
const dad = "👨‍🦳 Dad says: “I don't know what my sons are doing… but I hope they succeed.”";

// Sidebar toggle
let menuOpen = false;

function toggleMenu() {
    let sidebar = document.getElementById("sidebar");
    
    if (!menuOpen) {
        sidebar.style.left = "0px";  // Slide in
        menuOpen = true;
    } else {
        sidebar.style.left = "-250px"; // Slide out
        menuOpen = false;
    }
}

// Random quote generator
function loadQuote() {
    let roll = Math.random();

    if (roll < 1/200) {
        document.getElementById("quote-box").innerText = dad;
        return;
    }

    if (roll < 1/20) {
        document.getElementById("quote-box").innerText = ethan;
        return;
    }

    let randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    document.getElementById("quote-box").innerText = randomQuote;
}
