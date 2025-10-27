import React, { useState } from "react";
function GuessNumberGame({fixedVictoriousNumber}) {
    const [numberToGuess, setNumberToGuess] = useState(
        fixedVictoriousNumber ?? Math.floor(Math.random() * 100) + 1
    );
    const [guess, setGuess] = useState("");
    const [message, setMessage] = useState("");
    const [shake, setShake] = useState(false);
    const [attempts, setAttempts] = useState(0);
    const [bestScore, setBestScore] = useState(undefined);

    const validateGuess = (guess) => {
        const numGuess = parseInt(guess, 10);

        if (!guess || isNaN(numGuess)) {
            return [false, "Please provide a valid number!"];
        }

        if (numGuess < 1 || numGuess > 100) {
            return [false, "Number must be between 1 and 100!"];
        }

        return [true, numGuess];
    };

    const calcBestScore = (newScore) => {
        // initialize the bestScore state
        if(bestScore === undefined || newScore <= bestScore) {
            setBestScore(newScore)
        }
    }

    const handleGuess = () => {
        const [isValid, value] = validateGuess(guess);
        const newAttemptsValue = attempts + 1;
        console.log("newAttemptsValue: ", newAttemptsValue)

        if (!isValid) {
            setMessage(value);
            return;
        }

        const numGuess = parseInt(guess, 10);
        setAttempts(newAttemptsValue);

        // we had to show the "hint" after 3 attempts
        if (numGuess === numberToGuess) {
            calcBestScore(newAttemptsValue)
            setMessage(`🎉 Correct! You guessed the number in ${newAttemptsValue} attempts!`);
        } else {
            if(newAttemptsValue > 3) {
                setMessage(numGuess < numberToGuess ? "Hint: Too low!" : "Hint: Too high!");
            }
            setShake(true);
            setTimeout(() => setShake(false), 300); // shorter shake
        }
        setGuess("");
    };

    const handleReset = () => {
        setNumberToGuess(Math.floor(Math.random() * 100) + 1);
        setMessage("");
        setGuess("");
        setAttempts(0);
    };

    return (
        <div className="game-container">
            <h1>Guess the Number (1-100)</h1>
            <div className={`input-container ${shake ? "shake" : ""}`}>
                <input
                    type="number"
                    value={guess}
                    onChange={(e) => setGuess(e.target.value)}
                    placeholder="Enter your guess"
                />
                <button onClick={handleGuess}>Guess</button>
            </div>
            <p className="message">{message}</p>
            <p className="attempts">Attempts: {attempts}</p>
            {bestScore && <p>Best Score: {bestScore}</p>}
            <button className="reset-button" onClick={handleReset}>
                Reset Game
            </button>
        </div>
    );
}

export default GuessNumberGame;
