// JavaScript Quiz Game - Runs in Browser Console

const quizQuestions = [
    { question: "What is the capital of India?", answer: "new delhi" },
    { question: "What is 5 + 7?", answer: "12" },
    { question: "Which planet is known as the Red Planet?", answer: "mars" },
    { question: "What is the full form of HTML?", answer: "hypertext markup language" },
    { question: "Who wrote National Anthem of India?", answer: "rabindranath tagore" },
    { question: "What is the largest ocean on Earth?", answer: "pacific" }
];

function runQuiz() {
    let score = 0;

    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt("Q" + (i + 1) + ": " + quizQuestions[i].question);

        // If user clicks Cancel
        if (userAnswer === null) {
            alert("Quiz skipped! Correct answer was: " + quizQuestions[i].answer);
            continue;
        }

        // Normalize input - toLowerCase + trim
        let cleanedAnswer = userAnswer.toLowerCase().trim();
        let correctAnswer = quizQuestions[i].answer.toLowerCase().trim();

        if (cleanedAnswer === correctAnswer) {
            score++;
            alert("Correct! ✅ Your Score: " + score);
        } else {
            alert("Wrong! ❌ Correct answer is: " + quizQuestions[i].answer);
        }
    }

    alert("Quiz Finished! 🎉\nYour Final Score: " + score + " out of " + quizQuestions.length);
}

// Start the quiz
runQuiz();