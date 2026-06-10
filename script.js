const quizeData = [
    {
        question: "What does Js stand for?",
        options: ["java source", "javascript", "Just Script", "java Index"],
        answer: "JavaScript"
    },
    {
        question: "What is JavaScript?",
        options: ["A database", "A programming language", "An operating system", "A web browser"],
        answer: "A programming language"
    },
    {
        question: "Which keyword is used to declare a variable in JavaScript?",
        options: ["define", "variable", "let", "create"],
        answer: "let"
    },
    {
        question: "Which data type is used to store true or false values?",
        options: ["String", "Number", "Boolean", "Array"],
        answer: "Boolean"
    },
    {
        question: "Which of the following is a valid JavaScript variable name?",
        options: ["123name", "my-name", "myName", "my name"],
        answer: "myName"
    }
];

const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion() {
    resetState();

    let currentQuestion = quizeData[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;

    questionElement.innerHTML =
        questionNo + ". " + currentQuestion.question;

    currentQuestion.options.forEach(option => {
        const button = document.createElement("button");

        button.innerHTML = option;
        button.classList.add("btn");

        answerButton.appendChild(button);

        button.addEventListener("click", () => {
            selectAnswer(button);
        });
    });
}

function resetState() {
    nextButton.style.display = "none";

    while (answerButton.firstChild) {
        answerButton.removeChild(answerButton.firstChild);
    }
}

function selectAnswer(selectedBtn) {
    let currentQuestion = quizeData[currentQuestionIndex];

    let isCorrect =
        selectedBtn.innerHTML.toLowerCase() ===
        currentQuestion.answer.toLowerCase();

    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(answerButton.children).forEach(button => {

        if (
            button.innerHTML.toLowerCase() ===
            currentQuestion.answer.toLowerCase()
        ) {
            button.classList.add("correct");
        }

        button.disabled = true;
    });

    nextButton.style.display = "block";
}

function showScore() {
    resetState();

    questionElement.innerHTML =
        `You scored ${score} out of ${quizeData.length}!`;

    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;

    if (currentQuestionIndex < quizeData.length) {
        showQuestion();
    } else {
        showScore();
    }
}

nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < quizeData.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
});

startQuiz();