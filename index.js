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
const option1 = document.querySelector("#option1");
const option2 = document.querySelector("#option2");
const option3 = document.querySelector("#option3");
const option4 = document.querySelector("#option4");
const next = document.querySelector("#next");
const option = document.querySelectorAll(".option");
let score = 0;
let currentQuiz = 0;

const deselectAnswers = () => {
  answer.forEach((current) => {
    current.checked = false;
  });
};
const loadQuiz = () => {
  deselectAnswers();
  const currentQuizData = quizData[currentQuiz];
  questionEle.innerText = currentQuizData.question;
  option1.innerText = currentQuizData.options[0];
  option2.innerText = currentQuizData.options[1];
  option3.innerText = currentQuizData.options[2];
  option4.innerText = currentQuizData.options[3];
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
next.addEventListener("click", () => {
  const selectedOption = getSelected();
  if (selectedOption === quizData[currentQuiz].correct) {
    score = score + 1;
  }
  currentQuiz++;
  if (currentQuiz < quizData.length) {
    loadQuiz();
  }
});
