
const questions = [
    {
      question: "What does HTML stand for?",
      options: ["Hyperlinks and Text Markup Language", "Home Tool Markup Language", "Hyper Text Markup Language", "Hyper Text Machine Language"],
      answer: "Hyper Text Markup Language"
    },
    {
      question: "Which language is used for styling web pages?",
      options: ["HTML", "JQuery", "CSS", "XML"],
      answer: "CSS"
    },
    {
      question: "Which is not a JavaScript Framework?",
      options: ["React", "Angular", "Vue", "Cascading"],
      answer: "Cascading"
    },
    {
      question: "Inside which HTML element do we put the JavaScript?",
      options: ["<script>", "<js>", "<javascript>", "<code>"],
      answer: "<script>"
    }
  ];
  
  let currentQuestion = 0;
  let score = 0;
  let userName = "";
  let timerInterval;
  let timeLeft = 10;
  let progressInterval;
  
  // Elements
  const startScreen = document.getElementById("start-screen");
  const startBtn = document.getElementById("start-btn");
  const usernameInput = document.getElementById("username");
  
  const questionEl = document.getElementById("question");
  const greetUser = document.getElementById("greet-user");
  const optionsEl = document.getElementById("options");
  const nextBtn = document.getElementById("next-btn");
  const resultBox = document.getElementById("result");
  const scoreText = document.getElementById("score");
  const questionBox = document.getElementById("question-box");
  const timerText = document.getElementById("time-left");
  const progressBar = document.getElementById("progress-bar");
  
  // Start quiz
  startBtn.addEventListener("click", () => {
    userName = usernameInput.value.trim();
    if (userName === "") {
      alert("Please enter your name!");
      return;
    }
    startScreen.classList.add("hidden");
    questionBox.classList.remove("hidden");
    greetUser.textContent = `Hello, ${userName}!`;
    showQuestion();
  });
  
  // Show question
  function showQuestion() {
    resetTimer();
    resetProgressBar();
    const q = questions[currentQuestion];
    questionEl.textContent = q.question;
    optionsEl.innerHTML = "";
  
    q.options.forEach(opt => {
      const btn = document.createElement("button");
      btn.textContent = opt;
      btn.classList.add("option-btn");
      btn.onclick = () => checkAnswer(btn, q.answer);
      optionsEl.appendChild(btn);
    });
  
    nextBtn.style.display = "none";
    startTimer();
    startProgressBar();
  }
  
  // Answer check
  function checkAnswer(selectedBtn, correctAnswer) {
    clearInterval(timerInterval);
    clearInterval(progressInterval);
    const allBtns = document.querySelectorAll(".option-btn");
    allBtns.forEach(btn => {
      btn.disabled = true;
      if (btn.textContent === correctAnswer) {
        btn.classList.add("correct");
      } else {
        btn.classList.add("wrong");
      }
    });
  
    if (selectedBtn.textContent === correctAnswer) {
      score++;
    }
  
    nextBtn.style.display = "inline-block";
  }
  
  // Next button
  nextBtn.addEventListener("click", () => {
    currentQuestion++;
    if (currentQuestion < questions.length) {
      showQuestion();
    } else {
      showResult();
    }
  });
  
  // Show result
  function showResult() {
    questionBox.classList.add("hidden");
    resultBox.classList.remove("hidden");
    scoreText.textContent = `${userName}, you scored ${score} out of ${questions.length}`;
  }
  
  // Timer
  function startTimer() {
    timeLeft = 10;
    timerText.textContent = timeLeft;
    timerInterval = setInterval(() => {
      timeLeft--;
      timerText.textContent = timeLeft;
      if (timeLeft <= 0) {
        clearInterval(timerInterval);
        autoMark();
      }
    }, 1000);
  }
  
  function resetTimer() {
    clearInterval(timerInterval);
    timerText.textContent = "10";
  }
  
  function autoMark() {
    const allBtns = document.querySelectorAll(".option-btn");
    allBtns.forEach(btn => {
      btn.disabled = true;
      if (btn.textContent === questions[currentQuestion].answer) {
        btn.classList.add("correct");
      }
    });
    nextBtn.style.display = "inline-block";
  }
  
  // Progress Bar
  function startProgressBar() {
    let progress = 0;
    progressBar.style.width = progress + "%";
    progressInterval = setInterval(() => {
      progress++;
      progressBar.style.width = progress + "%";
      if (progress >= 100) {
        clearInterval(progressInterval);
      }
    }, (timeLeft * 10)); // Same duration as timer
  }
  
  function resetProgressBar() {
    progressBar.style.width = "0%";
  }
  
