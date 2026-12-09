// =========================================
// script.js - My Portfolio JavaScript
// Everyone aims for Standard: features 1-6 (see Part 5).
// Put a comment above each function you write.
// =========================================

// #1 (Core) - The Script Tag
// console.log a message when the page loads
console.log("Portfolio loaded!");

// #2 (Core) - Using the DOM
// use document.getElementById to put text on the page
document.getElementById("year").innerHTML = "2026";

// #3 (Core) - Functions in HTML
// a function that changes a color; call it from a button's onclick
function showMore() {
    let element = document.getElementById("more");
    element.hidden = element.hidden !== true;
}

// #4 (Standard) - Creating Elements
// build a list with document.createElement + appendChild
let skillsElem = document.getElementById("skills");
let skills = ["JavaScript & TypeScript", "HTML", "CSS", "Node.js", "C", "C++", "Python"];

if (skillsElem) {
    let buffer;
    for (let i = 0; i < skills.length; i++) {
        buffer = document.createElement("li");
        buffer.innerHTML = skills[i];
        skillsElem.appendChild(buffer);
    }
}

// #5 (Standard) - Styling Elements
// a light/dark mode button that changes .style
let darkMode = false;
function toggleDarkMode() {
    if (darkMode === false) {
        document.body.style.backgroundColor = "#1a1a2e";
        document.body.style.color = "white";
        darkMode = true;
    } else {
        document.body.style.backgroundColor = "";
        document.body.style.color = "";
        darkMode = false;
    }
}

// #6 (Standard) - This Keyword
// click a box or card to highlight it using this
function showDetails(card, details) {
    card.style.backgroundColor = "#ffe8ec";
    card.innerHTML = details;
}

// Challenge (optional extra credit): keyboard shortcut, setInterval animation,
// hidden nav / moving box, random fun fact with Math.random
