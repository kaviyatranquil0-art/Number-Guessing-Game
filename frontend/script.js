const guessHistory = document.getElementById("guess-history");
const guessInput = document.getElementById("guess-input");
const guessButton = document.getElementById("guess-btn");
const message = document.getElementById("message");
const attemptsDisplay = document.getElementById("attempts");
const secretNumber = document.getElementById("secret-number");

let attempts = 0;

guessButton.addEventListener("click", submitGuess);

async function submitGuess() {

    const guess = Number(guessInput.value);

    if (
        guessInput.value.trim() === "" ||
        !Number.isInteger(guess) ||
        guess < 1 ||
        guess > 100
    ) {
        message.textContent = "Enter a valid number between 1 and 100";
        message.style.color = "#f87171";
        return;
    }

    guessButton.disabled = true;

    restartButton.disabled = true;

    try {

        const response = await fetch("/guess", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                guess: guess
            })
        });

        if (!response.ok) {
            throw new Error("Request failed");
        }

        const data = await response.json();

        attempts++;
        attemptsDisplay.textContent = attempts;
        addGuessHistory(guess, data.message);

        message.textContent = data.message;
        message.style.color = "#c4b5fd";

        if (data.message === "You guessed the correct number") {

            secretNumber.textContent = guess;
            message.style.color = "#4ade80";

            guessInput.disabled = true;

        }

        guessInput.value = "";

    } catch (error) {

        message.textContent = "Unable to connect to the server";
        message.style.color = "#f87171";

    } finally {

        guessButton.disabled = guessInput.disabled;
        restartButton.disabled = false;

    }
}

const restartButton = document.getElementById("restart-btn");

restartButton.addEventListener("click", restartGame);

async function restartGame() {

    restartButton.disabled = true;
    guessButton.disabled = true;

    try {

        const response = await fetch("/restart", {
            method: "POST"
        });

        if (!response.ok) {
            throw new Error("Restart failed");
        }

        const data = await response.json();

        attempts = 0;
        attemptsDisplay.textContent = 0;
        guessHistory.innerHTML = "";

        secretNumber.textContent = "?";

        guessInput.value = "";
        guessInput.disabled = false;

        message.textContent = data.message;
        message.style.color = "#c4b5fd";

        guessInput.focus();

    } catch (error) {

        message.textContent = "Unable to restart the game";
        message.style.color = "#f87171";

    } finally {

        restartButton.disabled = false;
        guessButton.disabled = guessInput.disabled;

    }
}

function addGuessHistory(guess, result) {

    const listItem = document.createElement("li");

    if (result === "The number is higher") {
        listItem.textContent = `#${attempts} | ${guess} — Too low ↑`;
        listItem.style.color = "#60a5fa";
    }

    else if (result === "The number is lesser") {
        listItem.textContent = `#${attempts} | ${guess} — Too high ↓`;
        listItem.style.color = "#f87171";
    }

    else {
        listItem.textContent = `#${attempts} | ${guess} — ${result}`;

        if (result === "You guessed the correct number") {
            listItem.style.color = "#4ade80";
        }
    }

    guessHistory.appendChild(listItem);
}