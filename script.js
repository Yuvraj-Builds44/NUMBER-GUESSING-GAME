// ================= NUMBER GUESSING GAME =================

// Generate a random number between 1 and 100
let randomNumber = Math.floor(Math.random() * 100) + 1;

// Count number of attempts
let attempts = 0;

// ================= CHECK GUESS FUNCTION =================
function checkGuess() {

    // Get user input
    let userGuess = document.getElementById("guessInput").value;

    // Convert input to number
    userGuess = Number(userGuess);

    // Increase attempt count
    attempts++;

    // Get message element
    let message = document.getElementById("message");
    let attemptText = document.getElementById("attempts");

    // ================= LOGIC =================

    // Check if input is valid
    if (userGuess < 1 || userGuess > 100 || isNaN(userGuess)) {
        message.textContent = "⚠️ Please enter a number between 1 and 100";
        return;
    }

    // If guess is correct
    if (userGuess === randomNumber) {
        message.textContent = "🎉 Correct! You guessed it!";
        message.style.color = "green";
    }
    // If guess is too high
    else if (userGuess > randomNumber) {
        message.textContent = "📉 Too high! Try again.";
        message.style.color = "red";
    }
    // If guess is too low
    else {
        message.textContent = "📈 Too low! Try again.";
        message.style.color = "orange";
    }

    // Show attempts
    attemptText.textContent = "Attempts: " + attempts;
}

// ================= RESTART GAME =================
function restartGame() {

    // Generate new random number
    randomNumber = Math.floor(Math.random() * 100) + 1;

    // Reset attempts
    attempts = 0;

    // Clear input and messages
    document.getElementById("guessInput").value = "";
    document.getElementById("message").textContent = "";
    document.getElementById("attempts").textContent = "";
}




