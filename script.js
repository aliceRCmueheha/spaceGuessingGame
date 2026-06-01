const planets = [
  { name: 'Mercury', clue: 'This smallest planet is closest to the Sun and has a crater-covered surface.' },
  { name: 'Venus', clue: 'This planet is often called Earth’s twin, but its thick clouds trap heat.' },
  { name: 'Earth', clue: 'Our home planet has liquid water on its surface and supports life.' },
  { name: 'Mars', clue: 'The red planet is known for its dusty deserts and giant volcano.' },
  { name: 'Jupiter', clue: 'This giant gas planet is the largest in our solar system.' },
  { name: 'Saturn', clue: 'This planet is famous for its bright rings made of ice and rock.' },
  { name: 'Uranus', clue: 'This icy planet spins on its side and looks blue-green in color.' },
  { name: 'Neptune', clue: 'This farthest major planet has strong winds and a deep blue color.' },
];

const clueEl = document.getElementById('clue');
const scoreEl = document.getElementById('score');
const roundEl = document.getElementById('round');
const feedbackEl = document.getElementById('feedback');
const guessForm = document.getElementById('guess-form');
const guessInput = document.getElementById('guess');
const restartBtn = document.getElementById('restart-btn');
const startBtn = document.getElementById('start-btn');
const gameState = document.getElementById('game-state');
const colorBlindToggle = document.getElementById('colorblind-toggle');
const bigTextToggle = document.getElementById('big-text-toggle');

let currentRound = 0;
let score = 0;
let usedIndexes = new Set();
let currentPlanet = null;

function getRandomPlanet() {
  const available = planets.filter((_, index) => !usedIndexes.has(index));
  if (!available.length) {
    usedIndexes.clear();
    return planets[Math.floor(Math.random() * planets.length)];
  }

  const randomIndex = Math.floor(Math.random() * available.length);
  const selectedPlanet = available[randomIndex];
  const originalIndex = planets.indexOf(selectedPlanet);
  usedIndexes.add(originalIndex);
  return selectedPlanet;
}

function updateScoreAndRound() {
  scoreEl.textContent = score;
  roundEl.textContent = `${currentRound} / 5`;
}

function startRound() {
  if (currentRound >= 5) {
    feedbackEl.textContent = `Game over! You scored ${score} out of 5.`;
    feedbackEl.className = 'feedback';
    return;
  }

  currentPlanet = getRandomPlanet();
  currentRound += 1;
  clueEl.textContent = currentPlanet.clue;
  updateScoreAndRound();
  guessInput.value = '';
  guessInput.focus();
  feedbackEl.textContent = 'Type your answer and press Guess.';
  feedbackEl.className = 'feedback';
}

function handleGuess(event) {
  event.preventDefault();

  if (currentRound === 0) {
    feedbackEl.textContent = 'Press Start Game to begin.';
    feedbackEl.className = 'feedback error';
    return;
  }

  if (currentRound > 5) {
    feedbackEl.textContent = 'The game is over. Press Restart to play again.';
    feedbackEl.className = 'feedback';
    return;
  }

  const answer = guessInput.value.trim().toLowerCase();

  if (!answer) {
    feedbackEl.textContent = 'Please enter a planet name before guessing.';
    feedbackEl.className = 'feedback error';
    return;
  }

  if (!currentPlanet) {
    feedbackEl.textContent = 'The clue is not ready yet. Please try again.';
    feedbackEl.className = 'feedback error';
    return;
  }

  const isCorrect = currentPlanet.name.toLowerCase() === answer;

  if (isCorrect) {
    score += 1;
    scoreEl.textContent = score;
    feedbackEl.textContent = `Correct! ${currentPlanet.name} was the answer.`;
    feedbackEl.className = 'feedback success';
  } else {
    feedbackEl.textContent = `Not quite. The clue points to ${currentPlanet.name}.`;
    feedbackEl.className = 'feedback error';
  }

  setTimeout(() => {
    if (currentRound < 5) {
      startRound();
    } else {
      feedbackEl.textContent = `Game over! You scored ${score} out of 5.`;
      feedbackEl.className = 'feedback';
    }
  }, 900);
}

function resetGame() {
  currentRound = 0;
  score = 0;
  currentPlanet = null;
  usedIndexes.clear();
  updateScoreAndRound();
  feedbackEl.textContent = 'Press Start Game to begin your space mission.';
  feedbackEl.className = 'feedback';
  clueEl.textContent = 'Press Start Game to begin.';
  guessInput.value = '';
}

function showGame() {
  gameState.classList.remove('hidden');
  startBtn.classList.add('hidden');
  resetGame();
  startRound();
}

function savePreference(key, value) {
  localStorage.setItem(key, String(value));
}

function loadPreference(key, defaultValue) {
  const stored = localStorage.getItem(key);
  return stored === null ? defaultValue : stored === 'true';
}

function applyPreferences() {
  const colorBlindMode = loadPreference('colorBlindMode', false);
  const bigTextMode = loadPreference('bigTextMode', false);

  colorBlindToggle.checked = colorBlindMode;
  bigTextToggle.checked = bigTextMode;
  document.body.classList.toggle('colorblind', colorBlindMode);
  document.body.classList.toggle('large-text', bigTextMode);
}

function handleColorBlindChange() {
  const active = colorBlindToggle.checked;
  document.body.classList.toggle('colorblind', active);
  savePreference('colorBlindMode', active);
}

function handleBigTextChange() {
  const active = bigTextToggle.checked;
  document.body.classList.toggle('large-text', active);
  savePreference('bigTextMode', active);
}

guessForm.addEventListener('submit', handleGuess);
restartBtn.addEventListener('click', resetGame);
startBtn.addEventListener('click', showGame);
colorBlindToggle.addEventListener('change', handleColorBlindChange);
bigTextToggle.addEventListener('change', handleBigTextChange);

applyPreferences();
resetGame();
