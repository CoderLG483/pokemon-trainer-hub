"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const gameSelect = document.getElementById("game-select");
    const panels = document.querySelectorAll(".dex-panel");

    gameSelect.addEventListener("change", () => {
        const selectedGame = gameSelect.value;

        // 1. Hide every game section
        panels.forEach((panel) => {
            panel.hidden = true;
        });

        // 2. Show only the section matching the dropdown's value
        const activePanel = document.getElementById(selectedGame);
        if (activePanel) {
            activePanel.hidden = false;
        }
    });
});