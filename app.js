const indianGKQuestions = [
  { q: "What is the capital of India?", o:["Mumbai","New Delhi","Kolkata","Chennai"], a:1 },
  { q: "National animal of India?", o:["Lion","Elephant","Tiger","Horse"], a:2 },
  { q: "How many colours in Indian flag?", o:["2","3","4","5"], a:1 },
  { q: "National bird of India?", o:["Crow","Peacock","Sparrow","Pigeon"], a:1 },
  { q: "Taj Mahal is in?", o:["Delhi","Agra","Jaipur","Lucknow"], a:1 },
  { q: "National flower of India?", o:["Rose","Lotus","Lily","Sunflower"], a:1 },
  { q: "Indian Constitution year?", o:["1947","1950","1949","1952"], a:1 },
  { q: "National tree?", o:["Neem","Banyan","Peepal","Mango"], a:1 },
  { q: "RBI headquarters?", o:["Delhi","Mumbai","Chennai","Kolkata"], a:1 },
  { q: "First PM of India?", o:["Gandhi","Nehru","Patel","Bose"], a:1 },
  { q: "Lok Sabha term?", o:["4","5","6","7"], a:1 },
  { q: "National game?", o:["Cricket","Hockey","Kabaddi","Football"], a:1 },
  { q: "Father of Nation?", o:["Nehru","Bose","Gandhi","Bhagat Singh"], a:2 },
  { q: "Largest state?", o:["UP","MP","Rajasthan","Bihar"], a:2 },
  { q: "Longest river?", o:["Yamuna","Ganga","Godavari","Brahmaputra"], a:1 }
];

let questions = [];
let index = 0;
let score = 0;
let timePerQuestion = 10;
let timerInterval;
let userAnswers = [];

function showSubjects() {
  document.getElementById("home").style.display = "none";
  document.getElementById("subjects").style.display = "block";
}

function selectSubject(sub) {
  timePerQuestion = (sub === "Math" || sub === "Reasoning") ? 25 : 10;
  questions = indianGKQuestions;

  index = 0;
  score = 0;
  userAnswers = [];

  document.getElementById("subjects").style.display = "none";
  document.getElementById("test").style.display = "block";

  loadQuestion();
}

function loadQuestion() {
  clearInterval(timerInterval);

  let q = questions[index];

  document.getElementById("progress").innerText =
    "Question " + (index+1) + " / " + questions.length;

  document.getElementById("question").innerText = q.q;

  for (let i=0;i<4;i++){
    let btn = document.getElementById("opt"+i);
    btn.innerText = q.o[i];
    btn.className = "";
  }

  document.getElementById("result").innerText = "";
  startTimer();
}

function startTimer() {
  let t = timePerQuestion;
  document.getElementById("timer").innerText = "Time: " + t + "s";

  timerInterval = setInterval(()=>{
    t--;
    document.getElementById("timer").innerText = "Time: " + t + "s";
    if(t<=0){
      clearInterval(timerInterval);
      nextQuestion();
    }
  },1000);
}

function checkAnswer(opt) {
  clearInterval(timerInterval);
  userAnswers[index] = opt;

  for(let i=0;i<4;i++){
    document.getElementById("opt"+i).classList.add("disabled");
  }

  let correct = questions[index].a;

  if(opt === correct){
    score++;
    document.getElementById("opt"+opt).classList.add("correct");
    document.getElementById("result").innerText="Correct";
  } else {
    document.getElementById("opt"+opt).classList.add("wrong");
    document.getElementById("opt"+correct).classList.add("correct");
    document.getElementById("result").innerText="Wrong";
  }
}

function nextQuestion() {
  index++;
  if(index < questions.length) loadQuestion();
  else showResult();
}

function showResult() {
  let percent = Math.round((score / questions.length) * 100);
  let correct = score;
  let wrong = questions.length - score;

  document.getElementById("test").innerHTML = `
    <div class="result-box">
      <h2>Test Finished</h2>
      <p><b>Score:</b> ${score} / ${questions.length}</p>
      <p><b>Correct:</b> ${correct} | <b>Wrong:</b> ${wrong}</p>
      <p><b>Percentage:</b> ${percent}%</p>

      <div class="bar-bg">
        <div class="bar-fill" id="bar"></div>
      </div>

      <button onclick="showReview()">Review Answers</button>
      <button onclick="location.reload()">New Test</button>
    </div>
  `;

  setTimeout(() => {
    document.getElementById("bar").style.width = percent + "%";
  }, 100);
}

function showReview(){
  let html = "<h2>Answer Review</h2>";

  for(let i=0;i<questions.length;i++){
    let q = questions[i];
    let user = userAnswers[i];
    let correct = q.a;

    let status = (user === correct) ? "✔ Correct" : "✖ Wrong";

    html += `
      <div style="text-align:left;margin-bottom:10px;">
        <b>Q${i+1}:</b> ${q.q}<br>
        Your Answer: ${q.o[user]}<br>
        Correct Answer: ${q.o[correct]}<br>
        Status: ${status}
      </div>
      <hr>
    `;
  }

  html += `<button onclick="location.reload()">New Test</button>`;

  document.getElementById("test").innerHTML = html;
}