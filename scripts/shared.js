"use strict";

async function loadComponent(filePath, id) {
    const container = document.getElementById(id);
    if (!container) return;

    try {
        const response = await fetch(filePath);
        if (!response.ok) {
            throw new Error(`HTTP ${response.status} while loading ${filePath}`);
        }
        container.innerHTML = await response.text();
    } catch (error) {
        console.error("Component load failed:", error);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    loadComponent("components/header.html", "site-header");
    loadComponent("components/footer.html", "site-footer");
});