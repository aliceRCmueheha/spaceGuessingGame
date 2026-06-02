const planets = [
  // Planet-focused, approachable clues (pool of many questions)
  { name: 'Mercury', clue: 'This tiny world has no true atmosphere and experiences huge temperature swings.', difficulty: 'Easy', imageSearch: 'mercury planet crater' },
  { name: 'Venus', clue: 'Often the brightest object after the Moon, its surface is hidden by thick clouds of sulfuric acid.', difficulty: 'Easy', imageSearch: 'venus planet clouds' },
  { name: 'Earth', clue: 'The only known world with liquid water on the surface and diverse life.', difficulty: 'Easy', imageSearch: 'earth from space blue' },
  { name: 'Mars', clue: 'Has the tallest volcano in the solar system and dusty red rocks rich in iron.', difficulty: 'Easy', imageSearch: 'mars olympus mons red rocks' },
  { name: 'Jupiter', clue: 'A gas giant with a famous Great Red Spot — a long-lived storm.', difficulty: 'Easy', imageSearch: 'jupiter great red spot' },
  { name: 'Saturn', clue: 'Known for its broad ring system made of ice and rock particles.', difficulty: 'Easy', imageSearch: 'saturn rings close up' },
  { name: 'Uranus', clue: 'It rotates on its side, giving extreme seasons during its long orbit.', difficulty: 'Easy', imageSearch: 'uranus tilted planet' },
  { name: 'Neptune', clue: 'Farthest from the Sun and shows a deep blue color caused by methane.', difficulty: 'Easy', imageSearch: 'neptune blue planet' },
  { name: 'Pluto', clue: 'A distant icy world in the Kuiper Belt with a heart-shaped plain seen by New Horizons.', difficulty: 'Easy', imageSearch: 'pluto heart new horizons' },
  { name: 'Ceres', clue: 'The largest body in the asteroid belt, sometimes shows bright spots in craters.', difficulty: 'Easy', imageSearch: 'ceres bright spots dwarf' },
  { name: 'Io', clue: 'A moon covered in active volcanoes creating colorful sulfuric landscapes.', difficulty: 'Easy', imageSearch: 'io volcanic plumes' },
  { name: 'Europa', clue: 'An icy moon with possible oceans beneath a cracked surface of ice.', difficulty: 'Easy', imageSearch: 'europa ice surface cracks' },
  { name: 'Titan', clue: 'Saturn’s largest moon has a thick orange atmosphere and lakes of liquid methane.', difficulty: 'Easy', imageSearch: 'titan methane lakes' },
  { name: 'Ganymede', clue: 'Jupiter’s biggest moon is even larger than the planet Mercury.', difficulty: 'Medium', imageSearch: 'ganymede surface cracks' },
  { name: 'Callisto', clue: 'A heavily cratered moon of Jupiter that looks like an ancient landscape.', difficulty: 'Medium', imageSearch: 'callisto cratered surface' },
  { name: 'Enceladus', clue: 'This icy moon sprays water vapor and ice from cracks near its south pole.', difficulty: 'Medium', imageSearch: 'enceladus geysers cassini' },
  { name: 'Titania', clue: 'A large moon of Uranus with surface features named for Shakespearean characters.', difficulty: 'Medium', imageSearch: 'titania uranus moon' },
  { name: 'Mimas', clue: 'A small moon with a huge crater that makes it look like a famous sci-fi space station.', difficulty: 'Medium', imageSearch: 'mimas death star crater' },
  { name: 'Haumea', clue: 'A fast-spinning dwarf planet in the Kuiper Belt with an elongated shape.', difficulty: 'Medium', imageSearch: 'haumea dwarf planet' },
  { name: 'Makemake', clue: 'A bright Kuiper Belt object discovered in the outer solar system.', difficulty: 'Medium', imageSearch: 'makemake kuiper belt' },
  { name: 'Sun', clue: 'The star at the center of our solar system that provides heat and light to the planets.', difficulty: 'Easy', imageSearch: 'sun solar surface' },
  { name: 'Phobos', clue: 'One of Mars’ tiny moons, slowly spiraling inward toward its planet.', difficulty: 'Medium', imageSearch: 'phobos mars moon' },
  { name: 'Deimos', clue: 'The smaller, smoother moon of Mars that looks like a captured asteroid.', difficulty: 'Medium', imageSearch: 'deimos mars moon' },
  { name: 'Sedna', clue: 'A distant, icy body with a very long, elongated orbit in the outer solar system.', difficulty: 'Hard', imageSearch: 'sedna distant object' },
  { name: 'Eris', clue: 'A bright dwarf planet beyond Pluto whose discovery changed planet definitions.', difficulty: 'Hard', imageSearch: 'eris dwarf planet' },
  { name: 'Vesta', clue: 'A large asteroid with diverse surface features studied by the Dawn spacecraft.', difficulty: 'Hard', imageSearch: 'vesta asteroid dawn' },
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
const planetImageEl = document.getElementById('planet-image');
const difficultyEl = document.getElementById('difficulty');
const infoPanel = document.getElementById('info-panel');
const infoImage = document.getElementById('info-image');
const infoTitle = document.getElementById('info-title');
const infoDesc = document.getElementById('info-desc');
const infoOrigin = document.getElementById('info-origin');
const infoToggle = document.getElementById('info-toggle');
const infoTabsEl = document.getElementById('info-tabs');
const infoListEl = document.getElementById('info-list');

let answersData = [];
let selectedCategory = null;

// Load local answers database
async function loadAnswersData() {
  try {
    const res = await fetch('data/answers.json');
    answersData = await res.json();
  } catch (e) {
    console.log('Failed loading answers database', e);
    answersData = [];
  }
}

function showInfoEntry(entry) {
  infoTitle.textContent = entry.name;
  infoDesc.textContent = entry.short;
  infoOrigin.textContent = entry.origin;
  const img = entry.imageSearch ? getImageUrl(entry.imageSearch) : getImageUrl('nebula');
  img.then((url) => {
    infoImage.src = url;
    infoImage.alt = `${entry.name} image`;
  });
}

function getCategories() {
  const categories = answersData
    .map((entry) => entry.category || 'Other')
    .filter((value, index, array) => array.indexOf(value) === index);
  return categories.sort((a, b) => a.localeCompare(b));
}

function selectCategory(category) {
  selectedCategory = category;
  const tabs = infoTabsEl.querySelectorAll('button');
  tabs.forEach((tab) => {
    tab.classList.toggle('active', tab.dataset.category === category);
  });
  populateInfoList(category);
}

function populateInfoTabs() {
  if (!infoTabsEl || !answersData) return;
  infoTabsEl.innerHTML = '';
  const categories = getCategories();
  categories.forEach((category, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = category;
    button.dataset.category = category;
    button.className = index === 0 ? 'tab-button active' : 'tab-button';
    button.addEventListener('click', () => selectCategory(category));
    infoTabsEl.appendChild(button);
  });
  selectedCategory = categories[0] || null;
}

// Populate the sidebar list from answersData
function populateInfoList(category) {
  if (!infoListEl || !answersData) return;
  const filter = category || selectedCategory;
  infoListEl.innerHTML = '';
  const items = answersData
    .filter((entry) => !filter || entry.category === filter)
    .sort((a, b) => a.name.localeCompare(b.name));

  items.forEach((entry, index) => {
    const li = document.createElement('li');
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = `${entry.name} — ${entry.short}`;
    btn.addEventListener('click', () => {
      infoListEl.querySelectorAll('button').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      showInfoEntry(entry);
      if (window.innerWidth < 980) {
        infoPanel.style.display = 'block';
        infoPanel.setAttribute('data-open', 'true');
        infoToggle.setAttribute('aria-expanded', 'true');
      }
    });
    li.appendChild(btn);
    infoListEl.appendChild(li);
    if (index === 0) {
      btn.click();
    }
  });
}

let currentRound = 0;
let score = 0;
let usedIndexes = new Set();
let currentPlanet = null;

// Generic image queries for clue images — avoid using the actual answer as image
const genericImageQueries = [
  'nebula', 'galaxy', 'deep space', 'star cluster', 'space telescope', 'astronaut', 'cosmic dust', 'planetary nebula', 'milky way', 'aurora borealis'
];

// Fetch image from NASA Images API (images-api.nasa.gov)
async function getImageUrl(searchQuery) {
  try {
    const q = encodeURIComponent(searchQuery);
    const url = `https://images-api.nasa.gov/search?q=${q}&media_type=image`;
    const res = await fetch(url);
    const data = await res.json();
    const items = data.collection && data.collection.items;
    if (items && items.length) {
      // choose a random item so images vary per question
      const item = items[Math.floor(Math.random() * items.length)];
      // many results include a links array with an href to an image
      if (item.links && item.links.length && item.links[0].href) {
        return item.links[0].href;
      }
      // fallback: try fetching the asset list for the nasa_id
      if (item.data && item.data[0] && item.data[0].nasa_id) {
        try {
          const assetRes = await fetch(`https://images-api.nasa.gov/asset/${encodeURIComponent(item.data[0].nasa_id)}`);
          const assetData = await assetRes.json();
          if (assetData.collection && assetData.collection.items && assetData.collection.items.length) {
            return assetData.collection.items[0].href;
          }
        } catch (e) {
          console.log('NASA asset fetch error', e);
        }
      }
    }
  } catch (e) {
    console.log('NASA image fetch error', e);
  }
  // Fallback image
  return 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=500&h=300&fit=crop';
}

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
  roundEl.textContent = `${currentRound} / 10`;
}

async function startRound() {
  if (currentRound >= 10) {
    feedbackEl.textContent = `Game over! You scored ${score} out of 10.`;
    feedbackEl.className = 'feedback';
    planetImageEl.style.display = 'none';
    difficultyEl.textContent = '';
    return;
  }

  currentPlanet = getRandomPlanet();
  currentRound += 1;
  clueEl.textContent = currentPlanet.clue;
  difficultyEl.textContent = `Difficulty: ${currentPlanet.difficulty}`;
  updateScoreAndRound();
  guessInput.value = '';
  guessInput.focus();
  feedbackEl.textContent = 'Type your answer and press Guess.';
  feedbackEl.className = 'feedback';
  
  // Fetch and display a randomized generic space image (avoid showing the answer)
  planetImageEl.style.display = 'block';
  planetImageEl.style.opacity = '0.5';
  const randomQuery = genericImageQueries[Math.floor(Math.random() * genericImageQueries.length)];
  const imageUrl = await getImageUrl(randomQuery);
  planetImageEl.src = imageUrl;
  planetImageEl.alt = `Space imagery`;
  planetImageEl.style.opacity = '1';
}

function handleGuess(event) {
  event.preventDefault();

  if (currentRound === 0) {
    feedbackEl.textContent = 'Press Start Game to begin.';
    feedbackEl.className = 'feedback error';
    return;
  }

  if (currentRound > 10) {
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
    if (currentRound < 10) {
      startRound();
    } else {
      feedbackEl.textContent = `Game over! You scored ${score} out of 10.`;
      feedbackEl.className = 'feedback';
    }
  }, 900);
}

// Reset internal game state but keep the game UI visible
function resetState() {
  currentRound = 0;
  score = 0;
  currentPlanet = null;
  usedIndexes.clear();
  updateScoreAndRound();
  feedbackEl.textContent = 'Press Start Game to begin your space mission.';
  feedbackEl.className = 'feedback';
  clueEl.textContent = 'Press Start Game to begin.';
  difficultyEl.textContent = '';
  guessInput.value = '';
  planetImageEl.style.display = 'none';
}

// Called when the user clicks "Restart" — hide the game and show Start button
function resetGame() {
  resetState();
  gameState.classList.add('hidden');
  startBtn.classList.remove('hidden');
}

function showGame() {
  gameState.classList.remove('hidden');
  startBtn.classList.add('hidden');
  resetState();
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

// Toggle info panel on small screens
if (infoToggle) {
  infoToggle.addEventListener('click', () => {
    const expanded = infoPanel.getAttribute('data-open') === 'true';
    infoPanel.setAttribute('data-open', expanded ? 'false' : 'true');
    infoPanel.style.display = expanded ? 'none' : 'block';
    infoToggle.setAttribute('aria-expanded', String(!expanded));
  });
}

guessForm.addEventListener('submit', handleGuess);
restartBtn.addEventListener('click', resetGame);
startBtn.addEventListener('click', showGame);
colorBlindToggle.addEventListener('change', handleColorBlindChange);
bigTextToggle.addEventListener('change', handleBigTextChange);

applyPreferences();
// load local answers DB then reset UI
loadAnswersData().then(() => {
  populateInfoTabs();
  if (selectedCategory) {
    selectCategory(selectedCategory);
  } else {
    populateInfoList();
  }
  resetGame();
});
