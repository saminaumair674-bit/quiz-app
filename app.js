var quiz = [
  {
    question: "Q1:Which keyword declares a variable whose value can be reassigned within its block scope?",
    opt1: "object",
    opt2: "let",
    opt3: "define",
    opt4: "dim",
    ans: "let",
  },
  {
    question: "Q2: How do you write a single-line comment in JavaScript?",
    opt1: "//",
    opt2: "/",
    opt3: "NaN",
    opt4: "Error",
    ans: "//",
  },
  {
    question: "Q3: Which operator checks both value and type equality without type coercion?",
    opt1: "==",
    opt2: "*=*",
    opt3: "===",
    opt4: "=/",
    ans: "===",
  },
  {
    question: "Q4:How do you find the number of elements in an array arr?",
    opt1: "find()",
    opt2: "map()",
    opt3: "arr.length",
    opt4: "some()",
    ans: "arr.length",
  },
  {
    question: "Q5: How do you add an element to the end of an array",
    opt1: "pop",
    opt2: "shift",
    opt3: "push",
    opt4: "slice",
    ans: "push",
  },
  {
    question: "Q6: What does NaN stand for?",
    opt1: "Not a Name",
    opt2: "No a Number",
    opt3: "Not a Number",
    opt4: "Null and Nothing",
    ans: "Not a Number",
  },
  {
    question: "Q7: What is the result of '5' + 3 in JavaScript?",
    opt1: "8",
    opt2: "53",
    opt3: "5 3",
    opt4: "35",
    ans: "53",
  },
  {
    question: "Q8: What is the result of 10 - '3' in JavaScript?",
    opt1: "103",
    opt2: "13",
    opt3: "7",
    opt4: "17",
    ans: "7",
  },
  {
    question: "Q9: Which statement stops a loop or switch block immediately?",
    opt1: "result",
    opt2: "break",
    opt3: "loop",
    opt4: "case",
    ans: "break",
  },
  {
    question: "Q10: What does Boolean(0) evaluate to in JavaScript?",
    opt1: "NAN",
    opt2: "undefined",
    opt3: "true",
    opt4: "false",
    ans: "false",
  },
];

var index = 0;
var score = 0;

function renderQuiz() {
  var quizContainer = document.getElementById("quizContainer");
  var selected = document.querySelector('input[name="option"]:checked');

  if (index > 0) {
    if (selected === null) {
      alert("Please select an option first");
      return;
    }
    if (selected.value === quiz[index - 1].ans) {
      score++;
    }
  }

  if (!quiz[index]) {
    var percent = Math.round((score / quiz.length) * 100);

    var message = "Keep practicing, you will get there!";
    if (percent >= 80) {
      message = "Excellent work!";
    } else if (percent >= 50) {
      message = "Good job, a little more practice!";
    }

    quizContainer.innerHTML = `
      <div class="text-center">
        <p class="small-meta mb-1">Quiz complete</p>
        <h2 class="mb-3">Your Score is : ${score} / ${quiz.length}</h2>
        <div class="ring" style="--p: ${percent}"><span>${percent}%</span></div>
        <p class="mt-3 mb-4">${message}</p>
        <button class="btn btn-success w-100" onclick="restartQuiz()">Play again</button>
      </div>
    `;
    return;
  }

  // show question
  var q = quiz[index];
  var barPercent = Math.round((index / quiz.length) * 100);

  quizContainer.innerHTML = `
    <p class="small-meta">Question ${index + 1} of ${quiz.length} | Score: ${score}</p>
    <div class="progress mb-4">
      <div class="progress-bar" style="width: ${barPercent}%"></div>
    </div>
    <p class="question-text">${q.question}</p>
    <div class="options">
      <label class="option-card"><input type="radio" name="option" value="${q.opt1}"> ${q.opt1}</label>
      <label class="option-card"><input type="radio" name="option" value="${q.opt2}"> ${q.opt2}</label>
      <label class="option-card"><input type="radio" name="option" value="${q.opt3}"> ${q.opt3}</label>
      <label class="option-card"><input type="radio" name="option" value="${q.opt4}"> ${q.opt4}</label>
    </div>
    <button id="next" class="btn btn-success w-100 mt-3" onclick="renderQuiz()">Next</button>
  `;

  // last question: change Next to Submit
  if (index === quiz.length - 1) {
    var nextBtn = document.getElementById("next");
    nextBtn.innerHTML = "Submit";
    nextBtn.classList.add("btn-danger");
  }

  index++;
}

function restartQuiz() {
  index = 0;
  score = 0;
  renderQuiz();
}

renderQuiz();