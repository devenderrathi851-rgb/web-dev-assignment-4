// Prompt Quizzer – A Quiz Game

// Quiz questions array
const quizQuestions = [
    {
        question: "What is the capital of France?",
        answer: "paris"
    },
    {
        question: "Which planet is known as the Red Planet?",
        answer: "mars"
    },
    {
        question: "What is 5 + 7?",
        answer: "12"
    },
    {
        question: "Who is the President of Russia?",
        answer: "vladimir putin"
    },
    {
        question: "Which language is used for web development?",
        answer: "javascript"
    }
];

// Function to run the quiz
function runQuiz() {
    let score = 0;

    // Ask each question one by one
    for (let i = 0; i < quizQuestions.length; i++) {
        let userAnswer = prompt(quizQuestions[i].question);

        // Handle Cancel and normalize the answer
        userAnswer = (userAnswer || "").toLowerCase().trim();

        // Check the answer
        if (userAnswer === quizQuestions[i].answer) {
            alert("Correct!");
            score++;
        } else {
            alert("Wrong! The correct answer is: " + quizQuestions[i].answer);
        }
    }

    // Show the final score
    alert("Quiz Over! Your final score is " + score + " out of " + quizQuestions.length);
}

// Start the quiz
runQuiz();
