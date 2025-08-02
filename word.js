let scoreboardLetter = document.querySelectorAll(".scoreboard-letter");
let congratulations = document.querySelector(".congratulations");
const WORD_LENGTH = 5;
const MAX_ROWS = 6;
let currentRow = 0;
let currentLetter = 0;
let addletter = "";
let word = "HELLO"; // Example word to guess, can be replaced with any word
let gameOver = false; // Add this flag

async function init() {
    document.addEventListener("keydown", function handlekey(event) {
        if (gameOver) return; // Stop if game is over

        const key = event.key;

        // Only allow letters
        if (/^[a-zA-Z]$/.test(key) && currentLetter < WORD_LENGTH && currentRow < MAX_ROWS) {
            let boxIndex = currentRow * WORD_LENGTH + currentLetter;
            scoreboardLetter[boxIndex].innerText = key.toUpperCase();
            addletter += key.toUpperCase();
            currentLetter++;
        }
        // Handle backspace
        else if (key === "Backspace" && currentLetter > 0) {
            currentLetter--;
            let boxIndex = currentRow * WORD_LENGTH + currentLetter;
            scoreboardLetter[boxIndex].innerText = "";
            addletter = addletter.slice(0, -1);
        }
        // Handle Enter (move to next row if word is complete)
        else if (key === "Enter" && currentLetter === WORD_LENGTH && currentRow < MAX_ROWS) {
            // Color the current row
            for (let i = 0; i < WORD_LENGTH; i++) {
                let boxIndex = currentRow * WORD_LENGTH + i;
                let letter = scoreboardLetter[boxIndex].innerText;
                if (letter === word[i]) {
                    scoreboardLetter[boxIndex].style.backgroundColor = "green";
                    scoreboardLetter[boxIndex].style.color = "white";
                } else if (word.includes(letter)) {
                    scoreboardLetter[boxIndex].style.backgroundColor = "gold";
                    scoreboardLetter[boxIndex].style.color = "black";
                } else {
                    scoreboardLetter[boxIndex].style.backgroundColor = "red";
                    scoreboardLetter[boxIndex].style.color = "white";
                }
            }
            // Check for win
            if (addletter === word) {
                congratulations.innerText = "Congratulations! You've guessed the word!";
                gameOver = true; // Set the flag to stop the game
            }
            // Move to next row
            currentRow++;
            currentLetter = 0;
            addletter = "";
        }
    });
}
init();