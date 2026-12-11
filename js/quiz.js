// Ten-question interactive chess quiz.
const quizQuestions = [
  { question: "How many squares are on a chessboard?", answers: ["32", "64", "81", "100"], correct: 1 },
  { question: "Which piece moves in an L shape?", answers: ["Bishop", "Rook", "Knight", "Queen"], correct: 2 },
  { question: "What does checkmate mean?", answers: ["The king is under attack", "The king is trapped with no legal escape", "Both kings are attacked", "A pawn reached the last rank"], correct: 1 },
  { question: "What is the name of the opening 1.e4 c5?", answers: ["Italian Game", "French Defense", "Sicilian Defense", "Queen's Gambit"], correct: 2 },
  { question: "Which player is the 16th official World Chess Champion?", answers: ["Magnus Carlsen", "Garry Kasparov", "Bobby Fischer", "Viswanathan Anand"], correct: 0 },
  { question: "What is castling designed to do?", answers: ["Promote a pawn", "Protect the king and connect rooks", "Capture a knight", "Control the center"], correct: 1 },
  { question: "What opening begins 1.d4 d5 2.c4?", answers: ["Caro-Kann Defense", "Queen's Gambit", "Ruy Lopez", "English Opening"], correct: 1 },
  { question: "Which move is also a special pawn capture?", answers: ["Castling", "En passant", "Fork", "Pin"], correct: 1 },
  { question: "What is a fork?", answers: ["One piece attacks two or more targets", "A trapped rook", "A draw by repetition", "A pawn chain"], correct: 0 },
  { question: "How many queens does a player begin with?", answers: ["One", "Two", "Four", "Eight"], correct: 0 }
];

let currentQuestion = 0;
let score = 0;

function renderQuestion() {
  const quiz = document.getElementById("quizApp");
  const item = quizQuestions[currentQuestion];

  quiz.innerHTML =
    '<div class="quiz-progress">Question ' + (currentQuestion + 1) + ' of ' + quizQuestions.length + '</div>' +
    '<h2 style="font-size:34px">' + item.question + '</h2>' +
    '<div class="answers">' +
    item.answers.map(function (answer, index) {
      return '<button class="answer" type="button" data-index="' + index + '">' + answer + '</button>';
    }).join("") +
    '</div>';

  const answerButtons = quiz.querySelectorAll(".answer");
  answerButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      const selectedIndex = Number(button.dataset.index);
      answerButtons.forEach(function (answerButton) {
        answerButton.disabled = true;
      });

      if (selectedIndex === item.correct) {
        button.classList.add("correct");
        score++;
      } else {
        button.classList.add("wrong");
        answerButtons[item.correct].classList.add("correct");
      }

      const counter = document.getElementById("quizScoreCounter");
      if (counter) counter.textContent = "Score: " + score;

      window.setTimeout(function () {
        currentQuestion++;
        if (currentQuestion < quizQuestions.length) {
          renderQuestion();
        } else {
          renderResults();
        }
      }, 850);
    });
  });
}

function renderResults() {
  const quiz = document.getElementById("quizApp");
  const percentage = Math.round((score / quizQuestions.length) * 100);
  let message = "Keep practicing!";

  if (percentage >= 90) message = "Grandmaster level!";
  else if (percentage >= 70) message = "Strong chess knowledge!";
  else if (percentage >= 50) message = "Good foundation!";

  quiz.innerHTML =
    '<div class="quiz-result">' +
    '<p class="eyebrow" style="justify-content:center">Quiz complete</p>' +
    '<strong>' + score + '/' + quizQuestions.length + '</strong>' +
    '<h2>' + message + '</h2>' +
    '<p>You scored ' + percentage + '%. Review the chess tips and try again.</p>' +
    '<button class="button" id="restartQuiz" type="button">Restart quiz</button>' +
    '</div>';

  document.getElementById("restartQuiz").addEventListener("click", restartQuiz);
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  const counter = document.getElementById("quizScoreCounter");
  if (counter) counter.textContent = "Score: 0";
  renderQuestion();
}

renderQuestion();
