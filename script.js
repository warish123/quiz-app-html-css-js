const questions = [
    {
        question: "Which of the following is a semantic HTML tag?",
        answers: [
            { text: "<b>", correct: false },
            { text: "<article>", correct: true },
            { text: "<span>", correct: false },
            { text: "<div>", correct: false }
        ]
    },
    {
        question: "Which attribute opens a link in a new tab?",
        answers: [
            { text: 'target="_self"', correct: false },
            { text: 'target="_blank"', correct: true },
            { text: 'href="_new"', correct: false },
            { text: 'rel="newtab"', correct: false }
        ]
    },
    {
        question: "Which position keeps element fixed on scroll?",
        answers: [
            { text: "fixed", correct: true },
            { text: "sticky", correct: false },
            { text: "absolute", correct: false },
            { text: "relative", correct: false }
        ]
    },
    {
        question: "Selector for all <p> inside <div>?",
        answers: [
            { text: "div + p", correct: false },
            { text: "div > p", correct: false },
            { text: "div p", correct: true },
            { text: "p div", correct: false }
        ]
    },
    {
        question: "typeof null returns?",
        answers: [
            { text: '"object"', correct: true },
            { text: '"null"', correct: false },
            { text: '"undefined"', correct: false },
            { text: '"string"', correct: false }
        ]
    }
];

const timerEl = document.querySelector(".timer");
const timeBar = document.getElementById("timebar");
const questionEl = document.getElementById("question");
const answerButtons = document.getElementById("answer-button");
const nextBtn = document.getElementById("nextBtn");
const playAgainBtn = document.getElementById("playAgainBtn");
const questionNumber = document.getElementById("question-number");

const startScreen = document.querySelector(".start-screen");
const startBtn = document.getElementById("start-btn");
const quiz = document.querySelector(".app");

let currentIndex = 0;
let score = 0;
let timer;
let isAnswered = false;

/* Start Quiz */
startBtn.onclick = () => {
    startScreen.style.display = "none";
    quiz.style.display = "block";
    startQuiz();
};

function startQuiz(){
    currentIndex = 0;
    score = 0;
    nextBtn.style.display = "none";
    playAgainBtn.style.display = "none";
    showQuestion();
}

function showQuestion(){
    resetState();
    isAnswered = false;
    startTimer();

    const q = questions[currentIndex];
    questionEl.innerHTML = q.question;
    questionNumber.innerHTML = `Q.${currentIndex + 1} of ${questions.length}`;

    q.answers.forEach(ans => {
        const btn = document.createElement("button");
        btn.innerText = ans.text;
        btn.classList.add("btn");
        btn.dataset.correct = ans.correct;
        btn.onclick = selectAnswer;
        answerButtons.appendChild(btn);
    });
}

function selectAnswer(e){
    if(isAnswered) return;
    isAnswered = true;

    const selected = e.target;
    const correct = selected.dataset.correct === "true";

    if(correct){
        selected.classList.add("correct");
        score++;
    } else {
        selected.classList.add("incorrect");
    }

    showCorrectAnswer();
    clearInterval(timer);
    nextBtn.style.display = "block";
}

function showCorrectAnswer(){
    Array.from(answerButtons.children).forEach(btn => {
        btn.disabled = true;
        if(btn.dataset.correct === "true"){
            btn.classList.add("correct");
        }
    });
}

function resetState(){
    clearInterval(timer);
    nextBtn.style.display = "none";
    answerButtons.innerHTML = "";
}

function startTimer(){
    let timeLeft = 10;
    timerEl.innerText = timeLeft;
    timeBar.style.width = "100%";
    timeBar.style.transition = "none";
    void timeBar.offsetWidth;
    timeBar.style.transition = "width 10s linear";
    timeBar.style.width = "0%";

    timer = setInterval(() => {
        timeLeft--;
        timerEl.innerText = timeLeft;
        if(timeLeft === 0){
            clearInterval(timer);
            showCorrectAnswer();
            nextBtn.style.display = "block";
        }
    }, 1000);
}

nextBtn.onclick = () => {
    currentIndex++;
    if(currentIndex < questions.length){
        showQuestion();
    } else {
        showScore();
    }
};

function showScore(){
    resetState();
    const percentage = Math.round((score / questions.length) * 100);
    questionEl.innerHTML = `
        Score: ${score}/${questions.length} <br>
        Percentage: ${percentage}%
    `;
    questionNumber.style.display = "none";
    timerEl.style.display = "none";
    timeBar.style.display = "none";
    playAgainBtn.style.display = "block";
}

playAgainBtn.onclick = () => {
    questionNumber.style.display = "block";
    timerEl.style.display = "block";
    timeBar.style.display = "block";
    startQuiz();
};
