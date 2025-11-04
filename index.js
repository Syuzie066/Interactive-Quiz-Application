const questions = [
  {
    question: "Which language runs in a web browser?",
    answers: ["Python", "Java", "C", "JavaScript"],
    correct: "JavaScript"
  },
  {
    question: "What does CSS stand for?",
    answers: ["Central Style Sheets", "Cascading Style Sheets", "Computer Style System", "Creative Style Syntax"],
    correct: "Cascading Style Sheets"
  },
  {
    question: "What year was JavaScript launched?",
    answers: ["1996", "1995", "1994", "1997"],
    correct: "1995"
  },
  {
    question: "What does HTML stand for?",
    answers: ["HyperText Markup Language", "HighText Machine Language", "HyperTool Multi Language", "Home Tool Markup Language"],
    correct: "HyperText Markup Language"
  },
  {
    question: "Which company developed JavaScript?",
    answers: ["Netscape", "Microsoft", "Sun Microsystems", "Google"],
    correct: "Netscape"
  }
];

let index = 0;
let score = 0;

const questionText = document.getElementById("question-text");
const answersDiv = document.getElementById("answers");
const nextBtn = document.getElementById("next-btn");
const quizCard = document.getElementById("quiz-card");
const resultCard = document.getElementById("result-card");
const scoreEl = document.getElementById("score");
const totalEl = document.getElementById("total");
const restartBtn = document.getElementById("restart-btn");

function showQuestion() {
  resetState();

  const q = questions[index];
  questionText.textContent = q.question;

  q.answers.forEach(answer => {
    const button = document.createElement("button");
    button.textContent = answer;
    button.classList.add("answer-btn");
    button.addEventListener("click", selectAnswer);
    answersDiv.appendChild(button);
  });

  quizCard.classList.add("slide-in-right");
}

function resetState() {
  nextBtn.classList.add("hidden");
  answersDiv.innerHTML = "";
}

function selectAnswer(e) {
  const selected = e.target;
  const correct = questions[index].correct;

  Array.from(answersDiv.children).forEach(btn => {
    btn.disabled = true;
    if (btn.textContent === correct) {
      btn.classList.add("correct");
    } else if (btn === selected) {
      btn.classList.add("wrong");
    }
  });

  if (selected.textContent === correct) score++;

  nextBtn.classList.remove("hidden");
}

nextBtn.addEventListener("click", () => {
  quizCard.classList.remove("slide-in-right");
  quizCard.classList.add("slide-out-left");

  setTimeout(() => {
    index++;
    quizCard.classList.remove("slide-out-left");

    if (index < questions.length) {
      showQuestion();
    } else {
      showResult();
    }
  }, 500);
});

function showResult() {
  quizCard.classList.add("hidden");
  resultCard.classList.remove("hidden");
  scoreEl.textContent = score;
  totalEl.textContent = questions.length;
  resultCard.classList.add("fade-in");
}

restartBtn.addEventListener("click", () => {
  index = 0;
  score = 0;
  resultCard.classList.add("hidden");
  quizCard.classList.remove("hidden");
  showQuestion();
});

showQuestion();
