// Function to filter cake categories
function filterCategory(category) {
    console.log("Button clicked for:", category);
    
    const cards = document.querySelectorAll('.cake-card');
    const buttons = document.querySelectorAll('.filter-btn');

    // 1. Handle Button Glow (Active State)
    buttons.forEach(btn => btn.classList.remove('active'));
    event.currentTarget.classList.add('active');

    // 2. Filter the Cards
    cards.forEach(card => {
        if (category === 'all' || card.classList.contains(category)) {
            card.style.display = 'flex'; // Show match
        } else {
            card.style.display = 'none'; // Hide others
        }
    });
}

function showTab(tabId) {
    // Hide everything first
    const sections = document.querySelectorAll('.tab-content');
    sections.forEach(s => {
        s.style.display = 'none';
    });

    // Show the one we want
    const activeSection = document.getElementById(tabId);
    if (activeSection) {
        activeSection.style.display = 'block';
    } else {
        console.error("Could not find section: " + tabId);
    }

    // Optional: Scroll to top so they see the start of the page
    window.scrollTo(0, 0);
}// This function handles the "Home", "Bakery", "Contact" tabs
function showTab(tabId) {
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => {
        content.style.display = 'none';
    });

    const target = document.getElementById(tabId);
    if (target) {
        target.style.display = 'block';
    }
}

// This function handles the "All", "Kiddies", "Adults" categories
function filterCategory(category) {
    const cards = document.querySelectorAll('.cake-card');
    const buttons = document.querySelectorAll('.filter-btn');

    // 1. Update Button Glow
    buttons.forEach(btn => btn.classList.remove('active'));
    if (event) {
        event.currentTarget.classList.add('active');
    }

    // 2. Show or Hide Cards
    cards.forEach(card => {
        if (category === 'all' || card.classList.contains(category)) {
            card.style.display = 'flex';
        } else {
            card.style.display = 'none';
        }
    });
}