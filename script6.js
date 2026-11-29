// 1. setTimeout()

setTimeout(function () {
    document.getElementById("offer").textContent =
        "🎉 Special Offer: Get 20% OFF on selected travel packages!";
}, 3000);


// 2. setInterval()

const offers = [
    "🎉 Get 20% OFF on selected packages!",
    "✈️ Free airport transfer on international packages!",
    "🏨 Get complimentary hotel upgrades!",
    "🌍 Explore the world with WanderGo!"
];

let offerIndex = 0;

setInterval(function () {
    offerIndex++;

    if (offerIndex >= offers.length) {
        offerIndex = 0;
    }

    document.getElementById("offer").textContent =
        offers[offerIndex];

}, 5000);


// 3. CALLBACK FUNCTION

function authenticateUser(callback) {
    const welcome = document.getElementById("welcome");

    welcome.textContent = "Authenticating user...";

    setTimeout(function () {
        callback();
    }, 1500);
}


function loadUserPreferences() {
    const destination = localStorage.getItem("destination");

    if (destination) {
        document.getElementById("destination").value = destination;

        document.getElementById("savedMessage").textContent =
            "Previously selected destination: " + destination;
    }
}


function startJourney() {
    document.getElementById("welcome").textContent =
        "Starting your journey...";

    authenticateUser(function () {
        loadUserPreferences();

        document.getElementById("welcome").textContent =
            "Welcome to WanderGo! Your journey is ready.";
    });
}


// 4. FETCH API

async function loadPackages() {
    const loading = document.getElementById("loading");
    const container = document.getElementById("packageContainer");
    const error = document.getElementById("error");

    loading.style.display = "block";
    container.replaceChildren();
    error.textContent = "";

    try {
        const response = await fetch("packages.json");

        if (!response.ok) {
            throw new Error("Unable to load travel packages.");
        }

        const packages = await response.json();

        if (!Array.isArray(packages)) {
            throw new Error("Invalid package data.");
        }

        displayPackages(packages);

    } catch (err) {
        error.textContent = "❌ " + err.message;

    } finally {
        loading.style.display = "none";
    }
}


// 5. DISPLAY JSON DATA

function displayPackages(packages) {
    const container = document.getElementById("packageContainer");

    container.replaceChildren();

    if (packages.length === 0) {
        container.textContent = "No travel packages available.";
        return;
    }

    packages.forEach(function (pkg) {
        const card = document.createElement("div");
        card.className = "package";

        const title = document.createElement("h3");
        title.textContent = pkg.destination;

        const duration = document.createElement("p");
        duration.textContent = "Duration: " + pkg.duration;

        const price = document.createElement("p");
        price.textContent = "Price: ₹" +
            Number(pkg.price).toLocaleString("en-IN");

        const description = document.createElement("p");
        description.textContent = pkg.description;

        const button = document.createElement("button");
        button.textContent = "Select Destination";
        button.type = "button";

        button.addEventListener("click", function () {
            selectDestination(pkg.destination);
        });

        card.append(title, duration, price, description, button);
        container.appendChild(card);
    });
}


// 6. LOCAL STORAGE

function savePreference() {
    const destination = document.getElementById("destination").value;
    const message = document.getElementById("savedMessage");

    if (destination === "") {
        message.textContent = "Please select a destination.";
        return;
    }

    localStorage.setItem("destination", destination);

    message.textContent =
        "✅ Preference saved: " + destination;
}


function selectDestination(destination) {
    document.getElementById("destination").value = destination;

    localStorage.setItem("destination", destination);

    document.getElementById("savedMessage").textContent =
        "✅ " + destination + " has been saved as your preferred destination.";
}


// 7. SESSION STORAGE

function initializeSession() {
    let visitCount = Number(sessionStorage.getItem("visitCount")) || 0;

    visitCount++;

    sessionStorage.setItem("visitCount", visitCount);

    document.getElementById("sessionInfo").textContent =
        "Current browser session visit count: " + visitCount;
}


// 8. THEME USING LOCAL STORAGE

const themeButton = document.getElementById("themeBtn");

themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
    } else {
        localStorage.setItem("theme", "light");
    }
});


function loadTheme() {
    const theme = localStorage.getItem("theme");

    if (theme === "dark") {
        document.body.classList.add("dark");
    }
}


// 9. PAGE INITIALIZATION

document.addEventListener("DOMContentLoaded", function () {
    loadPackages();
    loadTheme();
    loadUserPreferences();
    initializeSession();

    document.getElementById("startBtn").addEventListener("click", startJourney);
    document.getElementById("saveBtn").addEventListener("click", savePreference);
});