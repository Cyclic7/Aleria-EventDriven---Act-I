// Get elements
const nameEl = document.getElementById("name");
const roleEl = document.getElementById("role");
const detailsEl = document.getElementById("details");
const imgEl = document.getElementById("profileImg");
const cardEl = document.getElementById("profileCard");
const bodyEl = document.body;

// Buttons
const toggleBtn = document.getElementById("toggleBtn");
const changeBtn = document.getElementById("changeBtn");
const changeBgBtn = document.getElementById("changeBgBtn");
const changeCardBtn = document.getElementById("changeCardBtn");

// Profiles data
const profiles = [
    {
        name: "John Doe",
        role: "Web Developer",
        email: "john@email.com",
        address: "Tubigon, Bohol",
        image: "mog1.jpg"  // Your local image file
    },
    {
        name: "Jane Doe", 
        role: "Software Tester",
        email: "jane@email.com",
        address: "Cebu City",
        image: "mog2.jpg"  // Your local image file
    }
];

let currentProfile = 0;

// Color options
const bgColors = ["#f0f0f0", "#e3f2fd", "#f3e5f5", "#e8f5e9", "#fff3e0"];
const cardColors = ["white", "#f8f9fa", "#e9ecef", "#f8f9fa", "#ffffff"];

let bgIndex = 0;
let cardIndex = 0;

// Toggle details
toggleBtn.addEventListener("click", () => {
    if (detailsEl.style.display === "none") {
        detailsEl.style.display = "block";
        toggleBtn.textContent = "Hide Details";
    } else {
        detailsEl.style.display = "none";
        toggleBtn.textContent = "Show Details";
    }
});

// Change profile
changeBtn.addEventListener("click", () => {
    currentProfile = (currentProfile + 1) % profiles.length;
    const profile = profiles[currentProfile];
    
    // Update profile
    nameEl.textContent = profile.name;
    roleEl.textContent = profile.role;
    imgEl.src = profile.image;
    
    // Update details
    detailsEl.innerHTML = `
        <p>Email: ${profile.email}</p>
        <p>Address: ${profile.address}</p>
    `;
    
    // Show details
    detailsEl.style.display = "block";
    toggleBtn.textContent = "Hide Details";
});

// Change background color
changeBgBtn.addEventListener("click", () => {
    bgIndex = (bgIndex + 1) % bgColors.length;
    bodyEl.style.backgroundColor = bgColors[bgIndex];
});

// Change card color  
changeCardBtn.addEventListener("click", () => {
    cardIndex = (cardIndex + 1) % cardColors.length;
    cardEl.style.backgroundColor = cardColors[cardIndex];
});