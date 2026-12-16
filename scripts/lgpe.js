"use strict";

document.addEventListener("DOMContentLoaded", () => {
    const STORAGE_KEY = "lgpe_home_progress";
    const checkboxes = document.querySelectorAll(".track-item");
    const progressBar = document.getElementById("lets-go-progress");
    const progressText = document.getElementById("progress-text");

    progressBar.max = checkboxes.length;

    function saveProgress() {
        // Grab all checked boxes, convert NodeList to Array, and extract their .value
        const checkedIds = Array.from(document.querySelectorAll(".track-item:checked"))
            .map((box) => box.value);

        // Convert array to JSON string and save to browser storage
        localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedIds));
    }

    function loadProgress() {
        const savedData = localStorage.getItem(STORAGE_KEY);
        if (!savedData) return; // Nothing saved yet

        const checkedIds = JSON.parse(savedData);

        checkboxes.forEach((box) => {
            if (checkedIds.includes(box.value)) {
                box.checked = true;
            }
        });
    }

    function progressUpdate() {
        const checkCount = document.querySelectorAll(".track-item:checked").length;
        const total = checkboxes.length;

        progressBar.value = checkCount;
        progressText.textContent = `${checkCount} / ${total}`;
    }

    // 1. Restore saved checkmarks first, then sync the progress bar immediately
    loadProgress();
    progressUpdate();

    // 2. Whenever a box changes, update the bar AND save to localStorage
    checkboxes.forEach((box) => {
        box.addEventListener("change", () => {
            progressUpdate();
            saveProgress();
        });
    });
});