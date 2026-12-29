const questions = [
  // WORLD CUP — 1 to 10
  {
    category: "WORLD CUP",
    question: "Which team did Uruguay defeat in the 1930 FIFA World Cup final?",
    options: ["Brazil", "Argentina", "Italy", "Yugoslavia"],
    correct: 1
  },
  {
    category: "WORLD CUP",
    question: "Which country became the first non-European nation to win a World Cup hosted in Europe?",
    options: ["Argentina", "Uruguay", "Brazil", "Italy"],
    correct: 2
  },
  {
    category: "WORLD CUP",
    question: "Which team did Uruguay defeat in the decisive match of the 1950 World Cup?",
    options: ["Brazil", "Sweden", "Spain", "England"],
    correct: 0
  },
  {
    category: "WORLD CUP",
    question: "Who scored a record 13 goals at the 1958 World Cup?",
    options: ["Pelé", "Sándor Kocsis", "Just Fontaine", "Garrincha"],
    correct: 2
  },
  {
    category: "WORLD CUP",
    question: "Which team did England defeat in the 1966 World Cup final?",
    options: ["Portugal", "West Germany", "Brazil", "Soviet Union"],
    correct: 1
  },
  {
    category: "WORLD CUP",
    question: "Who lost to West Germany in the 1974 World Cup final?",
    options: ["Italy", "Argentina", "Brazil", "Netherlands"],
    correct: 3
  },
  {
    category: "WORLD CUP",
    question: "Which team did Argentina defeat in the famous 1986 quarter-final featuring Maradona's two goals?",
    options: ["Brazil", "England", "Belgium", "West Germany"],
    correct: 1
  },
  {
    category: "WORLD CUP",
    question: "Which country defeated Brazil 3–0 in the 1998 World Cup final?",
    options: ["France", "Italy", "Croatia", "Netherlands"],
    correct: 0
  },
  {
    category: "WORLD CUP",
    question: "Which team did Spain defeat in the 2010 World Cup final?",
    options: ["Germany", "Uruguay", "Netherlands", "Brazil"],
    correct: 2
  },
  {
    category: "WORLD CUP",
    question: "Which country defeated Brazil 7–1 in the 2014 World Cup semi-final?",
    options: ["Argentina", "Germany", "Netherlands", "Spain"],
    correct: 1
  },

  // CHAMPIONS LEAGUE — 11 to 20
  {
    category: "CHAMPIONS LEAGUE",
    question: "Which club did Liverpool defeat in the 2005 final after recovering from 3–0 down?",
    options: ["Juventus", "AC Milan", "Barcelona", "Real Madrid"],
    correct: 1
  },
  {
    category: "CHAMPIONS LEAGUE",
    question: "Which club won the European Cup in both 1979 and 1980?",
    options: ["Aston Villa", "Hamburger SV", "Nottingham Forest", "Ajax"],
    correct: 2
  },
  {
    category: "CHAMPIONS LEAGUE",
    question: "Which club did Manchester United defeat in the dramatic 1999 final?",
    options: ["Bayern Munich", "Juventus", "Barcelona", "Borussia Dortmund"],
    correct: 0
  },
  {
    category: "CHAMPIONS LEAGUE",
    question: "Which club became the first French winner of the European Cup in 1993?",
    options: ["Paris Saint-Germain", "Monaco", "Lyon", "Marseille"],
    correct: 3
  },
  {
    category: "CHAMPIONS LEAGUE",
    question: "Which team did Porto defeat in the 2004 Champions League final?",
    options: ["Deportivo La Coruña", "Monaco", "Chelsea", "AC Milan"],
    correct: 1
  },
  {
    category: "CHAMPIONS LEAGUE",
    question: "Which club lost to Manchester United on penalties in the 2008 final?",
    options: ["Chelsea", "Liverpool", "Arsenal", "Barcelona"],
    correct: 0
  },
  {
    category: "CHAMPIONS LEAGUE",
    question: "Where was the 2012 Champions League final held, when Chelsea defeated Bayern on penalties?",
    options: ["Wembley Stadium", "San Siro", "Allianz Arena", "Stade de France"],
    correct: 2
  },
  {
    category: "CHAMPIONS LEAGUE",
    question: "Which team did Bayern Munich defeat in the 2013 final?",
    options: ["Real Madrid", "Borussia Dortmund", "Barcelona", "Manchester United"],
    correct: 1
  },
  {
    category: "CHAMPIONS LEAGUE",
    question: "Which club did Real Madrid defeat 4–1 in the 2017 final?",
    options: ["Atlético Madrid", "Bayern Munich", "Juventus", "Liverpool"],
    correct: 2
  },
  {
    category: "CHAMPIONS LEAGUE",
    question: "Which club did Bayern Munich defeat 1–0 in the 2020 final?",
    options: ["Paris Saint-Germain", "Barcelona", "Manchester City", "Chelsea"],
    correct: 0
  },

  // FOOTBALL HISTORY — 21 to 30
  {
    category: "FOOTBALL HISTORY",
    question: "In which year were the first widely recognised Laws of Association Football written?",
    options: ["1848", "1863", "1872", "1886"],
    correct: 1
  },
  {
    category: "FOOTBALL HISTORY",
    question: "Which two national teams played the first recognised international football match in 1872?",
    options: ["England and Wales", "Scotland and Ireland", "England and Scotland", "France and England"],
    correct: 2
  },
  {
    category: "FOOTBALL HISTORY",
    question: "In which year was The Football Association founded in England?",
    options: ["1857", "1863", "1871", "1886"],
    correct: 1
  },
  {
    category: "FOOTBALL HISTORY",
    question: "Who was the first winner of the Ballon d'Or in 1956?",
    options: ["Alfredo Di Stéfano", "Stanley Matthews", "Raymond Kopa", "Ferenc Puskás"],
    correct: 1
  },
  {
    category: "FOOTBALL HISTORY",
    question: "In which year was the penalty kick introduced into the Laws of the Game?",
    options: ["1872", "1886", "1891", "1904"],
    correct: 2
  },
  {
    category: "FOOTBALL HISTORY",
    question: "In which city was FIFA founded in 1904?",
    options: ["London", "Rome", "Paris", "Zurich"],
    correct: 2
  },
  {
    category: "FOOTBALL HISTORY",
    question: "Which country hosted the first FIFA World Cup in 1930?",
    options: ["Italy", "Brazil", "Uruguay", "Argentina"],
    correct: 2
  },
  {
    category: "FOOTBALL HISTORY",
    question: "Which club won the first edition of the European Cup in 1956?",
    options: ["Real Madrid", "AC Milan", "Benfica", "Barcelona"],
    correct: 0
  },
  {
    category: "FOOTBALL HISTORY",
    question: "Which national team won the first European Championship in 1960?",
    options: ["Yugoslavia", "Soviet Union", "Spain", "France"],
    correct: 1
  },
  {
    category: "FOOTBALL HISTORY",
    question: "Which country won the inaugural Africa Cup of Nations in 1957?",
    options: ["Sudan", "Ethiopia", "Egypt", "Ghana"],
    correct: 2
  },

  // PLAYERS — 31 to 40
  {
    category: "PLAYERS",
    question: "Who remains the only goalkeeper to have won the Ballon d'Or?",
    options: ["Gianluigi Buffon", "Oliver Kahn", "Lev Yashin", "Manuel Neuer"],
    correct: 2
  },
  {
    category: "PLAYERS",
    question: "Which French striker scored 13 goals at the 1958 World Cup?",
    options: ["Michel Platini", "Just Fontaine", "Thierry Henry", "Jean-Pierre Papin"],
    correct: 1
  },
  {
    category: "PLAYERS",
    question: "Which player is the only one to have won three men's FIFA World Cup titles?",
    options: ["Diego Maradona", "Franz Beckenbauer", "Pelé", "Cafu"],
    correct: 2
  },
  {
    category: "PLAYERS",
    question: "Who scored 10 goals for West Germany at the 1970 World Cup?",
    options: ["Franz Beckenbauer", "Gerd Müller", "Jürgen Klinsmann", "Karl-Heinz Rummenigge"],
    correct: 1
  },
  {
    category: "PLAYERS",
    question: "Which player won the Golden Ball as the best player at the 1986 World Cup?",
    options: ["Gary Lineker", "Diego Maradona", "Michel Platini", "Emilio Butragueño"],
    correct: 1
  },
  {
    category: "PLAYERS",
    question: "Who scored the famous volley in the 1988 European Championship final?",
    options: ["Ruud Gullit", "Dennis Bergkamp", "Marco van Basten", "Frank Rijkaard"],
    correct: 2
  },
  {
    category: "PLAYERS",
    question: "How many goals did Zinedine Zidane score in the 1998 World Cup final?",
    options: ["One", "Two", "Three", "None"],
    correct: 1
  },
  {
    category: "PLAYERS",
    question: "Who scored five goals in a single match against Cameroon at the 1994 World Cup?",
    options: ["Oleg Salenko", "Hristo Stoichkov", "Romário", "Roberto Baggio"],
    correct: 0
  },
  {
    category: "PLAYERS",
    question: "Who became the first African player to win the Ballon d'Or in 1995?",
    options: ["Samuel Eto'o", "Didier Drogba", "George Weah", "Abedi Pelé"],
    correct: 2
  },
  {
    category: "PLAYERS",
    question: "Which goalkeeper won the Golden Ball at the 2002 World Cup?",
    options: ["Iker Casillas", "Oliver Kahn", "Rüştü Reçber", "Fabien Barthez"],
    correct: 1
  },

  // TEAMS — 41 to 50
  {
    category: "TEAMS",
    question: "Which club became the first British team to win the European Cup?",
    options: ["Liverpool", "Manchester United", "Celtic", "Nottingham Forest"],
    correct: 2
  },
  {
    category: "TEAMS",
    question: "Which club won three consecutive European Cups from 1974 to 1976?",
    options: ["Ajax", "Bayern Munich", "Liverpool", "Real Madrid"],
    correct: 1
  },
  {
    category: "TEAMS",
    question: "Which club completed the 2003–04 Premier League season unbeaten?",
    options: ["Chelsea", "Manchester United", "Arsenal", "Liverpool"],
    correct: 2
  },
  {
    category: "TEAMS",
    question: "Which club won the Premier League title in the 2015–16 season?",
    options: ["Tottenham Hotspur", "Leicester City", "Chelsea", "Manchester City"],
    correct: 1
  },
  {
    category: "TEAMS",
    question: "Which club won the first five editions of the European Cup?",
    options: ["Benfica", "Real Madrid", "AC Milan", "Barcelona"],
    correct: 1
  },
  {
    category: "TEAMS",
    question: "Which English club won back-to-back European Cups in 1979 and 1980?",
    options: ["Liverpool", "Aston Villa", "Nottingham Forest", "Manchester United"],
    correct: 2
  },
  {
    category: "TEAMS",
    question: "Which club won its first UEFA Champions League title in 2023?",
    options: ["Paris Saint-Germain", "Manchester City", "Atlético Madrid", "Tottenham Hotspur"],
    correct: 1
  },
  {
    category: "TEAMS",
    question: "Which Italian club has won the European Cup/Champions League seven times?",
    options: ["Inter Milan", "Juventus", "AC Milan", "Roma"],
    correct: 2
  },
  {
    category: "TEAMS",
    question: "Which club won the European Cup in 1985 and 1996?",
    options: ["Juventus", "Ajax", "Porto", "Borussia Dortmund"],
    correct: 0
  },
  {
    category: "TEAMS",
    question: "Which Portuguese club won the European Cup in 1987 and the Champions League in 2004?",
    options: ["Benfica", "Sporting CP", "Porto", "Braga"],
    correct: 2
  }
];
const explanations = [
  // WORLD CUP
  "Uruguay defeated Argentina 4–2 in the first World Cup final in 1930.",
  "Brazil became the first non-European team to win a World Cup hosted in Europe in 1958.",
  "Uruguay defeated Brazil 2–1 in the decisive match of the 1950 World Cup.",
  "Just Fontaine scored 13 goals for France at the 1958 World Cup.",
  "England defeated West Germany 4–2 after extra time in the 1966 final.",
  "The Netherlands lost 2–1 to West Germany in the 1974 final.",
  "Argentina defeated England 2–1 in the 1986 quarter-final.",
  "France defeated Brazil 3–0 in the 1998 final.",
  "Spain defeated the Netherlands 1–0 in the 2010 final.",
  "Germany defeated Brazil 7–1 in the 2014 semi-final.",

  // CHAMPIONS LEAGUE
  "Liverpool defeated AC Milan on penalties after the match finished 3–3.",
  "Nottingham Forest won the European Cup in 1979 and 1980.",
  "Manchester United scored twice in stoppage time to beat Bayern Munich 2–1.",
  "Marseille defeated AC Milan 1–0 in the 1993 final.",
  "Porto defeated Monaco 3–0 in the 2004 final.",
  "Chelsea defeated Manchester United on penalties in Moscow in 2008.",
  "The 2012 final was played at Bayern Munich's home stadium, the Allianz Arena.",
  "Bayern Munich defeated Borussia Dortmund 2–1 at Wembley in 2013.",
  "Real Madrid defeated Juventus 4–1 in the 2017 final.",
  "Bayern Munich defeated Paris Saint-Germain 1–0 in the 2020 final.",

  // FOOTBALL HISTORY
  "The Football Association published its first Laws of the Game in 1863.",
  "Scotland and England played the first recognised international match in 1872.",
  "The Football Association was founded in London in 1863.",
  "Stanley Matthews received the first Ballon d'Or in 1956.",
  "The penalty kick was introduced into the Laws of the Game in 1891.",
  "FIFA was founded in Paris on 21 May 1904.",
  "Uruguay hosted the first FIFA World Cup in 1930.",
  "Real Madrid won the first European Cup in 1956.",
  "The Soviet Union won the first European Championship in 1960.",
  "Egypt won the inaugural Africa Cup of Nations in 1957.",

  // PLAYERS
  "Lev Yashin is the only goalkeeper to have won the men's Ballon d'Or.",
  "Just Fontaine scored 13 goals at the 1958 World Cup.",
  "Pelé won three World Cups: 1958, 1962 and 1970.",
  "Gerd Müller scored 10 goals for West Germany at the 1970 World Cup.",
  "Diego Maradona received the Golden Ball at the 1986 World Cup.",
  "Marco van Basten scored his famous volley against the Soviet Union in the 1988 Euro final.",
  "Zinedine Zidane scored both of France's goals in the 1998 World Cup final.",
  "Oleg Salenko scored five goals against Cameroon in 1994.",
  "George Weah became the first African winner of the Ballon d'Or in 1995.",
  "Oliver Kahn won the Golden Ball at the 2002 World Cup.",

  // TEAMS
  "Celtic became the first British club to win the European Cup in 1967.",
  "Bayern Munich won three consecutive European Cups from 1974 to 1976.",
  "Arsenal completed the 2003–04 Premier League season without losing a match.",
  "Leicester City won the Premier League in the 2015–16 season.",
  "Real Madrid won the first five European Cup editions, from 1956 to 1960.",
  "Nottingham Forest won consecutive European Cups in 1979 and 1980.",
  "Manchester City won its first Champions League title in 2023.",
  "AC Milan has won the European Cup/Champions League seven times.",
  "Juventus won the European Cup in 1985 and 1996.",
  "Porto won the European Cup in 1987 and the Champions League in 2004."
];
let currentQuestion = 0;
let correctAnswers = 0;
let answered = false;

const startButton = document.getElementById("startBtn");
const hero = document.getElementById("home");
const quiz = document.getElementById("quiz");

const questionText = document.getElementById("questionText");
const questionCategory = document.getElementById("questionCategory");
const optionsBox = document.getElementById("options");
const feedback = document.getElementById("feedback");
const nextButton = document.getElementById("nextButton");
const questionNumber = document.getElementById("questionNumber");
const progressFill = document.getElementById("progressFill");
const progressPercent = document.getElementById("progressPercent");
const liveScore = document.getElementById("liveScore");
const soundButton = document.getElementById("soundButton");

let soundEnabled = true;
let audioContext = null;

function playTone(frequency, duration, type = "sine") {
  if (!soundEnabled) return;

  try {
    const AudioContextClass =
      window.AudioContext || window.webkitAudioContext;

    if (!AudioContextClass) return;

    if (!audioContext) {
      audioContext = new AudioContextClass();
    }

    if (audioContext.state === "suspended") {
      audioContext.resume();
    }

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.type = type;
    oscillator.frequency.value = frequency;

    gain.gain.setValueAtTime(0.08, audioContext.currentTime);
    gain.gain.exponentialRampToValueAtTime(
      0.001,
      audioContext.currentTime + duration
    );

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.start();
    oscillator.stop(audioContext.currentTime + duration);

  } catch (error) {
    console.log("Audio is not available");
  }
}

soundButton.addEventListener("click", () => {
  soundEnabled = !soundEnabled;

  soundButton.textContent = soundEnabled
    ? "🔊 Sound ON"
    : "🔇 Sound OFF";

  if (soundEnabled) {
    playTone(600, 0.12);
  }
});


function loadQuestion() {
  answered = false;
  liveScore.textContent = `SCORE: ${correctAnswers}`;
document.querySelector(".question-card").classList.remove("result-mode");
  const q = questions[currentQuestion];
const questionCard = document.querySelector(".question-card");

questionCard.classList.remove("question-enter");

void questionCard.offsetWidth;

questionCard.classList.add("question-enter");
  questionText.textContent = q.question;
  questionCategory.textContent = q.category;

  questionNumber.textContent =
    `QUESTION ${String(currentQuestion + 1).padStart(2, "0")} / ${questions.length}`;

  const progress = (currentQuestion / questions.length) * 100;
  progressFill.style.width = progress + "%";
  progressPercent.textContent = Math.round(progress) + "%";

  feedback.textContent = "";
  feedback.className = "feedback";

  nextButton.disabled = true;
  nextButton.textContent = "Next Question →";

  optionsBox.innerHTML = "";

  q.options.forEach((option, index) => {
    const button = document.createElement("button");
    button.className = "option";

    button.innerHTML =
      `<span class="option-letter">${String.fromCharCode(65 + index)}</span>${option}`;

    button.addEventListener("click", () => selectAnswer(index));

    optionsBox.appendChild(button);
  });
}

function selectAnswer(index) {
  if (answered) return;

  answered = true;playTone(500, 0.08);

if (index === questions[currentQuestion].correct) {
  setTimeout(() => playTone(750, 0.18), 100);
  setTimeout(() => playTone(950, 0.22), 220);
} else {
  playTone(220, 0.3, "triangle");

  if (navigator.vibrate) {
    navigator.vibrate(120);
  }
}

  const q = questions[currentQuestion];
  const buttons = optionsBox.querySelectorAll(".option");

  buttons.forEach((button, i) => {
    button.disabled = true;

    if (i === q.correct) {
      button.classList.add("correct");
    }
  });

  if (index === q.correct) {
    correctAnswers++;
    liveScore.textContent = `SCORE: ${correctAnswers}`;
    feedback.textContent = "✓ Correct! Excellent!";
    feedback.className = "feedback good";
  } else {
    buttons[index].classList.add("wrong");
    feedback.textContent =
      "✕ Incorrect! The correct answer is " + q.options[q.correct];
    feedback.className = "feedback bad";
  }
feedback.innerHTML += `
  <div class="answer-explanation">
    <strong>Did you know?</strong>
    <p>${explanations[currentQuestion]}</p>
  </div>
`;
  nextButton.disabled = false;
}

function showResults() {
  const wrongAnswers = questions.length - correctAnswers;
  const percentage = Math.round(
    (correctAnswers / questions.length) * 100
  );

  let message = "Good try! Keep practicing.";

  if (percentage === 100) {
    message = "Perfect score! You're a football expert!";
  } else if (percentage >= 70) {
    message = "Excellent work! You know your football!";
  } else if (percentage >= 40) {
    message = "Nice effort! You're getting better!";
  }

  questionNumber.textContent = "QUIZ COMPLETED";
  progressFill.style.width = "100%";
  progressPercent.textContent = "100%";

  questionText.textContent = "YOUR FINAL SCORE";

  optionsBox.innerHTML = "";

  feedback.innerHTML = `
    <div class="result-score">${percentage}<span>%</span></div>
    <div class="result-message">${message}</div>

    <div class="result-stats">
      <div class="result-stat">
        <strong>${correctAnswers}</strong>
        <span>Correct</span>
      </div>

      <div class="result-stat">
        <strong>${wrongAnswers}</strong>
        <span>Wrong</span>
      </div>

      <div class="result-stat">
        <strong>${questions.length}</strong>
        <span>Total</span>
      </div>
    </div>
  `;

  feedback.className = "feedback result-feedback";

  document.querySelector(".question-card").classList.add("result-mode");

  nextButton.textContent = "Back to Home";
}

startButton.addEventListener("click", () => {
  currentQuestion = 0;
  correctAnswers = 0;

  hero.style.display = "none";
  quiz.style.display = "block";

  loadQuestion();

  quiz.scrollIntoView({ behavior: "smooth" });
});
nextButton.addEventListener("click", () => {

  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    loadQuestion();
  } else if (currentQuestion === questions.length - 1) {
    showResults();
    currentQuestion = questions.length;
  } else {
    quiz.style.display = "none";
    hero.style.display = "flex";

    currentQuestion = 0;
    correctAnswers = 0;

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

});