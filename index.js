const readline = require("readline");

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Trivia Questions
const questions = [
    {
        question: "What is the capital city of Tanzania?",
        options: ["Dodoma", "Mwanza", "Moshi", "Zanzibar"],
        answer: 0
    },
    {
        question: "Who was the 4th president of Kenya?",
        options: ["Ruto", "Uhuru", "Kibaki", "Moi"],
        answer: 1
    },
    {
        question: "Which club won the Champions League last season?",
        options: ["Manchester City", "Barcelona", "PSG", "Real Madrid"],
        answer: 2
    },
    {
        question: "Which club won the English Premier League last season?",
        options: ["Arsenal", "Manchester United", "Chelsea", "Liverpool"],
        answer: 3
    },
    {
        question: "Which planet is known as the Red Planet?",
        options: ["venus", "Mars", "Earth", "Saturn"],
        answer: 0
    },
    {
        question: "Who is the current president of the USA?",
        options: ["Obama", "George Bush", "Trump", "Biden"],
        answer: 2
    }
];

let currentIndex = 0;
let score = 0;
let timeLeft = 30;
let timer;

// Timer function
function startTimer() {
    timer = setInterval(() => {
        timeLeft--;
        process.stdout.write(`Time Left: ${timeLeft}s\r`);

        if (timeLeft <= 0) {
            console.log("\n⏰ Time's up!");
            endGame();
        }
    }, 1000);
}

// Ask a question
function askQuestion() {
    if (currentIndex >= questions.length) {
        return endGame();
    }

    const q = questions[currentIndex];

    console.log(`\nQuestion ${currentIndex + 1}: ${q.question}`);

    q.options.map((opt, i) => console.log(`${i + 1}. ${opt}`));

    rl.question("Your answer: ", (userInput) => {
        validateAnswer(parseInt(userInput) - 1);
    });
}

// Validate answer
function validateAnswer(userAnswer) {
    const correctAnswer = questions[currentIndex].answer;

    if (userAnswer === correctAnswer) {
        console.log("✅ Correct!");
        score++;
    } else {
        console.log(`❌ Incorrect! Correct answer was: ${questions[currentIndex].options[correctAnswer]}`);
    }

    currentIndex++;
    askQuestion();
}

// Start quiz
function startGame() {
    console.clear();
    console.log("🎮 Welcome to the Robert Trivia Quiz!");
    console.log("You have 30 seconds to answer all questions.\n");

    startTimer();
    askQuestion();
}

// End game
function endGame() {
    clearInterval(timer);
    console.log("\n🏁 Game Over!");
    console.log(`Your Score: ${score}/${questions.length}`);
    rl.close();
}

// Start program
rl.question("Type 'start' to begin the quiz: ", (input) => {
    if (input.toLowerCase() === "start") {
        startGame();
    } else {
        console.log("Exiting...");
        rl.close();
    }
});
