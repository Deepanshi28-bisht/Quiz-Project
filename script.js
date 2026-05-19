const quizData = [
  {
    question:
      "Which CSS property is used to control the spacing between elements?",
    options: ["margin", "padding", "spacing", "border-spacing"],
    correct: 0,
  },
  {
    question: "Which HTML tag is used to create a hyperlink?",
    options: ["<a>", "<link>", "<href>", "<url>"],
    correct: 0,
  },
  {
    question: "Which JavaScript method is used to select an element by ID?",
    options: [
      "getElementById()",
      "querySelectorAll()",
      "getElementsByClassName()",
      "selectById()",
    ],
    correct: 0,
  },
  {
    question: "Which CSS property changes the text color?",
    options: ["font-color", "text-color", "color", "background-color"],
    correct: 2,
  },
  {
    question: "Which keyword is used to declare a constant in JavaScript?",
    options: ["let", "var", "const", "static"],
    correct: 2,
  },
  {
    question: "Which flexbox property aligns items vertically?",
    options: [
      "justify-content",
      "align-items",
      "flex-direction",
      "align-content",
    ],
    correct: 1,
  },
  {
    question: "Which method is used to add an element at the end of an array?",
    options: ["push()", "pop()", "shift()", "concat()"],
    correct: 0,
  },
  {
    question: "Which CSS unit is relative to the root font size?",
    options: ["px", "em", "rem", "%"],
    correct: 2,
  },
  {
    question: "Which JavaScript method converts JSON into an object?",
    options: [
      "JSON.stringify()",
      "JSON.parse()",
      "JSON.convert()",
      "JSON.object()",
    ],
    correct: 1,
  },
  {
    question: "Which HTML attribute is used for image source?",
    options: ["href", "src", "alt", "link"],
    correct: 1,
  },
];
const answer = document.querySelectorAll(".answer");
const questionEle = document.querySelector("#question");
const next = document.querySelector("#next");
const maincard = document.querySelector(".maincard");
const optionEle = document.querySelectorAll(".optionEle");
const showAnswerEle = document.getElementById("showAnswerEle");

let currentQuiz = 0;
let score = 0;
const showAnswer = () => {
  quizData.forEach((item, index) => {
    const createDiv = document.createElement("div");
    createDiv.className =
      "flex flex-col justify-between bg-white shadow-md rounded-2xl min-w-[320px] max-w-[320px] h-[320px] p-6 flex-shrink-0";

    const h2 = document.createElement("h2");
    h2.textContent = `Q.${index + 1} ${item.question}`;
    createDiv.appendChild(h2);

    item.options.forEach((list, optionIndex) => {
      const span = document.createElement("span");
      span.textContent = list;
      if (optionIndex === item.correct) {
        span.classList.add("bg-green-500", "p-1");
      }
      if (optionIndex === userAnswers[index] && optionIndex !== item.correct) {
        span.classList.add("bg-red-500", "p-1");
      }
      createDiv.appendChild(span);
    });
    showAnswerEle.appendChild(createDiv);
  });
};

const deselectAnswers = () => {
  answer.forEach((current) => {
    current.checked = false;
  });
};
const loadQuiz = () => {
  deselectAnswers();
  const currentQuizData = quizData[currentQuiz];
  questionEle.innerText = `Q${currentQuiz + 1}. ${currentQuizData.question}`;
  optionEle.forEach((option, index) => {
    option.innerText = currentQuizData.options[index];
  });
};

loadQuiz();

const getSelected = () => {
  let ans_index;
  answer.forEach((current, index) => {
    if (current.checked) {
      ans_index = index;
    }
  });
  return ans_index;
};
const userAnswers = [];

next.addEventListener("click", () => {
  const selectedOption = getSelected();
  if (selectedOption === undefined) {
    alert("Please select any one option");
    return;
  }
  userAnswers.push(selectedOption);

  if (selectedOption === quizData[currentQuiz].correct) {
    score++;
  }
  currentQuiz++;
  if (currentQuiz < quizData.length) {
    loadQuiz();
  } else {
    maincard.classList.add("hidden");
    const result = document.getElementById("result");
    result.classList.remove("hidden");
    const scoree = result.querySelector(".score");
    scoree.innerText = `Your score is ${score}/${quizData.length}`;
    const answerButton = document.querySelector("#answerButton");
    answerButton.addEventListener("click", () => {
      showAnswerEle.classList.remove("hidden");
      result.classList.add("hidden");
      showAnswer();
    });
  }
});
