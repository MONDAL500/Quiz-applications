


const questions = [
  {
    question: "Which of these is not a Java keyword?",
    answers: [
      { text: "static", correct: false },
      { text: "Boolean", correct: true },
      { text: "void", correct: false },
      { text: "private", correct: false },
    ],
  },
  {
    question: "Which data type is used to create a variable that should store text?",
    answers: [
      { text: "String", correct: true },
      { text: "Txt", correct: false },
      { text: "char", correct: false },
      { text: "text", correct: false },
    ],
  },
  {
    question: "How do you start a single-line comment in Java?",
    answers: [
      { text: "//", correct: true },
      { text: "#", correct: false },
      { text: "/*", correct: false },
      { text: "<!--", correct: false },
    ],
  },
  {
    question: "Which method is used to print text in Java?",
    answers: [
      { text: "console.log()", correct: false },
      { text: "System.out.print()", correct: true },
      { text: "printf()", correct: false },
      { text: "echo()", correct: false },
    ],
  },
  {
    question: "What is the extension of compiled Java classes?",
    answers: [
      { text: ".java", correct: false },
      { text: ".class", correct: true },
      { text: ".txt", correct: false },
      { text: ".jar", correct: false },
    ],
  },
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");
const startButton = document.getElementById("start-btn");
const timerElement = document.getElementById("timer");

let currentQuestionIndex = 0;
let score = 0;
let timeLeft = 60;
let timer;

startButton.addEventListener("click", startQuiz);

function startQuiz() {
  startButton.style.display = "none";
  currentQuestionIndex = 0;
  score = 0;
  timeLeft = 60;
  startTimer();
  showQuestion();
}

function startTimer() {
  timerElement.textContent = `Time: ${timeLeft}s`;
  timer = setInterval(() => {
    timeLeft--;
    timerElement.textContent = `Time: ${timeLeft}s`;
    if (timeLeft <= 0) {
      clearInterval(timer);
      showScore();
    }
  }, 1000);
}

function showQuestion() {
  resetState();
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.innerHTML = currentQuestion.question;

  currentQuestion.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.innerHTML = answer.text;
    button.classList.add("btn");
    button.addEventListener("click", () => selectAnswer(answer));
    answerButtons.appendChild(button);
  });
}

function resetState() {
  nextButton.style.display = "none";
  answerButtons.innerHTML = "";
}

function selectAnswer(answer) {
  const correct = answer.correct;
  if (correct) score++;
  Array.from(answerButtons.children).forEach((button) => {
    if (button.innerHTML === answer.text && correct) {
      button.style.background = "#00b894";
    } else if (button.innerHTML === answer.text && !correct) {
      button.style.background = "#d63031";
    }
    button.disabled = true;
  });
  nextButton.style.display = "block";
}

function showScore() {
  clearInterval(timer);
  resetState();
  questionElement.innerHTML = `🎯 You scored ${score} out of ${questions.length}!`;
  nextButton.innerHTML = "Play Again";
  nextButton.style.display = "block";
  nextButton.onclick = startQuiz; // smoother than reloading page
}

nextButton.addEventListener("click", () => {
  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex++;
    showQuestion();
  } else {
    showScore();
  }
});


