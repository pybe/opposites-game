// ═══════════════════════════════════════════════
// THE FLIP GAME — game.js
// All game logic, word data, and state management
// ═══════════════════════════════════════════════

// ── Word Banks ──────────────────────────────────

const SIMPLE_PAIRS = [
  { word: "Hot", answers: ["cold", "cool", "freezing", "chilly", "frigid"] },
  { word: "Big", answers: ["small", "little", "tiny", "miniature", "mini"] },
  { word: "Fast", answers: ["slow", "sluggish", "leisurely", "unhurried"] },
  { word: "Light", answers: ["dark", "darkness", "dim", "shadowy"] },
  { word: "Up", answers: ["down", "below", "beneath"] },
  { word: "Happy", answers: ["sad", "unhappy", "miserable", "sorrowful", "gloomy"] },
  { word: "Loud", answers: ["quiet", "silent", "soft", "hushed", "mute"] },
  { word: "Old", answers: ["young", "new", "youthful", "fresh"] },
  { word: "Rich", answers: ["poor", "broke", "impoverished", "destitute"] },
  { word: "Strong", answers: ["weak", "feeble", "frail", "fragile"] },
  { word: "Tall", answers: ["short", "small", "low", "little"] },
  { word: "Wide", answers: ["narrow", "thin", "slim", "slender"] },
  { word: "Deep", answers: ["shallow", "superficial", "surface"] },
  { word: "Hard", answers: ["soft", "easy", "gentle", "tender"] },
  { word: "Smooth", answers: ["rough", "coarse", "bumpy", "rugged", "textured"] },
  { word: "Wet", answers: ["dry", "arid", "parched", "dehydrated"] },
  { word: "Full", answers: ["empty", "vacant", "hollow", "bare"] },
  { word: "Early", answers: ["late", "tardy", "delayed", "overdue"] },
  { word: "Brave", answers: ["cowardly", "scared", "timid", "fearful", "afraid"] },
  { word: "Sweet", answers: ["bitter", "sour", "tart", "acidic"] },
  { word: "Love", answers: ["hate", "hatred", "loathe", "detest", "despise"] },
  { word: "Win", answers: ["lose", "loss", "fail", "defeat"] },
  { word: "Push", answers: ["pull", "drag", "tug", "yank"] },
  { word: "Open", answers: ["close", "closed", "shut", "seal"] },
  { word: "Begin", answers: ["end", "finish", "stop", "conclude", "cease"] },
  { word: "Give", answers: ["take", "receive", "grab", "seize"] },
  { word: "Rise", answers: ["fall", "drop", "descend", "sink", "decline"] },
  { word: "True", answers: ["false", "wrong", "untrue", "fake", "lie"] },
  { word: "Alive", answers: ["dead", "lifeless", "deceased", "extinct"] },
  { word: "Peace", answers: ["war", "conflict", "violence", "chaos", "battle"] },
];

const DOUBLE_FLIP_PAIRS = [
  { word: "Wealthy", hint: "(synonym of Rich)", answers: ["poor", "broke", "destitute", "impoverished", "needy"] },
  { word: "Enormous", hint: "(synonym of Big)", answers: ["tiny", "minuscule", "small", "microscopic", "little"] },
  { word: "Rapid", hint: "(synonym of Fast)", answers: ["slow", "sluggish", "leisurely", "unhurried", "gradual"] },
  { word: "Ancient", hint: "(synonym of Old)", answers: ["modern", "new", "recent", "contemporary", "young", "current"] },
  { word: "Joyful", hint: "(synonym of Happy)", answers: ["sad", "miserable", "sorrowful", "gloomy", "unhappy", "depressed"] },
  { word: "Colossal", hint: "(synonym of Huge)", answers: ["tiny", "miniature", "small", "minuscule", "microscopic", "little"] },
  { word: "Fearless", hint: "(synonym of Brave)", answers: ["cowardly", "timid", "scared", "afraid", "fearful"] },
  { word: "Frigid", hint: "(synonym of Cold)", answers: ["hot", "warm", "boiling", "scorching", "burning", "heated"] },
  { word: "Brilliant", hint: "(synonym of Bright)", answers: ["dim", "dark", "dull", "gloomy", "shadowy"] },
  { word: "Furious", hint: "(synonym of Angry)", answers: ["calm", "peaceful", "serene", "tranquil", "relaxed", "happy"] },
  { word: "Gorgeous", hint: "(synonym of Beautiful)", answers: ["ugly", "hideous", "grotesque", "unattractive", "plain"] },
  { word: "Famished", hint: "(synonym of Hungry)", answers: ["full", "stuffed", "satisfied", "satiated"] },
  { word: "Exhausted", hint: "(synonym of Tired)", answers: ["energetic", "awake", "alert", "rested", "refreshed", "lively"] },
  { word: "Terrified", hint: "(synonym of Scared)", answers: ["brave", "fearless", "courageous", "bold", "confident", "calm"] },
  { word: "Drenched", hint: "(synonym of Wet)", answers: ["dry", "arid", "parched", "dehydrated", "bone-dry"] },
  { word: "Miniature", hint: "(synonym of Small)", answers: ["huge", "enormous", "giant", "massive", "colossal", "gigantic", "big", "large"] },
  { word: "Deafening", hint: "(synonym of Loud)", answers: ["quiet", "silent", "hushed", "soft", "mute", "muted"] },
  { word: "Blissful", hint: "(synonym of Happy)", answers: ["miserable", "sad", "wretched", "unhappy", "depressed", "gloomy"] },
];

const CATEGORY_FLIP_PAIRS = [
  { word: "Lion", category: "Danger Level", answers: ["kitten", "lamb", "bunny", "puppy", "hamster"] },
  { word: "Ocean", category: "Size", answers: ["puddle", "pond", "droplet", "drop", "dewdrop"] },
  { word: "Thunder", category: "Volume", answers: ["whisper", "silence", "murmur", "hush"] },
  { word: "Diamond", category: "Value", answers: ["pebble", "dirt", "trash", "rubble", "rock", "mud", "dust"] },
  { word: "Skyscraper", category: "Height", answers: ["basement", "hole", "pit", "tunnel", "ditch", "trench"] },
  { word: "Cheetah", category: "Speed", answers: ["snail", "sloth", "turtle", "tortoise", "slug"] },
  { word: "Sun", category: "Temperature", answers: ["ice", "frost", "glacier", "snow", "iceberg", "arctic"] },
  { word: "Feather", category: "Weight", answers: ["anvil", "boulder", "lead", "brick", "iron", "anchor", "rock"] },
  { word: "Silk", category: "Texture", answers: ["sandpaper", "gravel", "burlap", "concrete", "bark"] },
  { word: "Honey", category: "Taste", answers: ["lemon", "vinegar", "grapefruit", "lime", "quinine"] },
  { word: "Einstein", category: "Simplicity", answers: ["child", "baby", "toddler", "infant", "kid"] },
  { word: "Marathon", category: "Duration", answers: ["sprint", "blink", "instant", "flash", "moment", "second"] },
  { word: "Fortress", category: "Vulnerability", answers: ["tent", "bubble", "sandcastle", "glass", "paper"] },
  { word: "Library", category: "Noise", answers: ["concert", "nightclub", "stadium", "festival", "club", "rave"] },
  { word: "Microscope", category: "Scale", answers: ["telescope", "satellite", "binoculars", "observatory"] },
  { word: "Sahara", category: "Moisture", answers: ["rainforest", "swamp", "marsh", "ocean", "waterfall", "jungle"] },
  { word: "Tortoise", category: "Pace", answers: ["falcon", "cheetah", "rocket", "bullet", "jet", "hawk"] },
];

// ── Game State ──────────────────────────────────

const ROUNDS_PER_GAME = 10;
const ROUND_TIME = 5000; // 5 seconds
const SOLO_TIME = 60000; // 60 seconds
const ANSWER_DISPLAY_TIME = 1500; // show correct answer for 1.5s

let state = {
  screen: "title", // title | game | end
  mode: null, // simple | double | category | solo
  words: [],
  currentIndex: 0,
  score: 0,
  totalPossible: 0,
  correct: 0,
  answered: 0,
  roundTimer: null,
  soloTimer: null,
  soloTimeLeft: 60,
  timerStart: null,
  timerDuration: null,
  animFrameId: null,
  isShowingAnswer: false,
};

// ── Utility ─────────────────────────────────────

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ── DOM References ──────────────────────────────

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

// ── Screen Management ───────────────────────────

function showScreen(name) {
  $$(".screen").forEach((s) => s.classList.remove("active"));
  $(`#${name}-screen`).classList.add("active");
  state.screen = name;
}

// ── Game Initialization ─────────────────────────

function startGame(mode) {
  state.mode = mode;
  state.score = 0;
  state.correct = 0;
  state.answered = 0;
  state.totalPossible = 0;
  state.currentIndex = 0;
  state.isShowingAnswer = false;

  // Build word list
  switch (mode) {
    case "simple":
      state.words = shuffle(SIMPLE_PAIRS).slice(0, ROUNDS_PER_GAME);
      state.words.forEach(() => (state.totalPossible += 1));
      break;
    case "double":
      state.words = shuffle(DOUBLE_FLIP_PAIRS).slice(0, ROUNDS_PER_GAME);
      state.words.forEach(() => (state.totalPossible += 2));
      break;
    case "category":
      state.words = shuffle(CATEGORY_FLIP_PAIRS).slice(0, ROUNDS_PER_GAME);
      state.words.forEach(() => (state.totalPossible += 2));
      break;
    case "solo":
      // Mix all types
      const all = [
        ...SIMPLE_PAIRS.map((p) => ({ ...p, type: "simple" })),
        ...DOUBLE_FLIP_PAIRS.map((p) => ({ ...p, type: "double" })),
        ...CATEGORY_FLIP_PAIRS.map((p) => ({ ...p, type: "category" })),
      ];
      state.words = shuffle(all);
      state.totalPossible = 0; // calculated as we go
      break;
  }

  showScreen("game");
  updateGameUI();

  if (mode === "solo") {
    startSoloTimer();
  }

  showRound();
}

// ── Round Management ────────────────────────────

function showRound() {
  if (state.isShowingAnswer) return;

  const pair = getCurrentPair();
  if (!pair) {
    endGame();
    return;
  }

  // Update word display
  $("#game-word").textContent = pair.word;

  // Category display
  const catEl = $("#game-category");
  if (pair.category) {
    catEl.textContent = pair.category;
    catEl.classList.add("visible");
  } else if (pair.hint && state.mode === "double") {
    catEl.textContent = pair.hint;
    catEl.classList.add("visible");
  } else if (pair.type === "double" && pair.hint) {
    catEl.textContent = pair.hint;
    catEl.classList.add("visible");
  } else if (pair.type === "category" && pair.category) {
    catEl.textContent = pair.category;
    catEl.classList.add("visible");
  } else {
    catEl.textContent = "";
    catEl.classList.remove("visible");
  }

  // Mode badge for solo
  const badgeEl = $("#mode-badge");
  if (state.mode === "solo" && pair.type) {
    const labels = { simple: "Simple", double: "Double Flip", category: "Category Flip" };
    badgeEl.textContent = labels[pair.type] || "";
    badgeEl.classList.add("visible");
  } else {
    badgeEl.classList.remove("visible");
  }

  // Clear and focus input
  const input = $("#answer-input");
  input.value = "";
  input.disabled = false;
  input.focus();

  // Reset feedback
  $("#feedback").className = "feedback";
  $("#feedback").textContent = "";

  updateGameUI();

  // Start round timer (not for solo — solo has global timer)
  if (state.mode !== "solo") {
    startRoundTimer();
  }
}

function getCurrentPair() {
  if (state.currentIndex >= state.words.length) return null;
  return state.words[state.currentIndex];
}

function getPointValue(pair) {
  if (state.mode === "solo") {
    return pair.type === "simple" ? 1 : 2;
  }
  return state.mode === "simple" ? 1 : 2;
}

// ── Timer ───────────────────────────────────────

function startRoundTimer() {
  clearRoundTimer();

  const timerBar = $("#timer-bar");
  const timerText = $("#timer-text");

  // Reset bar
  timerBar.style.transition = "none";
  timerBar.style.width = "100%";
  timerBar.classList.remove("warning");

  // Force reflow
  timerBar.offsetHeight;

  // Animate
  timerBar.style.transition = `width ${ROUND_TIME}ms linear`;
  timerBar.style.width = "0%";

  state.timerStart = Date.now();
  state.timerDuration = ROUND_TIME;

  // Update text countdown
  function updateTimerText() {
    const elapsed = Date.now() - state.timerStart;
    const remaining = Math.max(0, ROUND_TIME - elapsed);
    const seconds = Math.ceil(remaining / 1000);
    timerText.textContent = seconds + "s";

    if (remaining <= 2000) {
      timerBar.classList.add("warning");
    }

    if (remaining > 0) {
      state.animFrameId = requestAnimationFrame(updateTimerText);
    }
  }
  state.animFrameId = requestAnimationFrame(updateTimerText);

  state.roundTimer = setTimeout(() => {
    onTimeUp();
  }, ROUND_TIME);
}

function clearRoundTimer() {
  if (state.roundTimer) {
    clearTimeout(state.roundTimer);
    state.roundTimer = null;
  }
  if (state.animFrameId) {
    cancelAnimationFrame(state.animFrameId);
    state.animFrameId = null;
  }
}

function startSoloTimer() {
  state.soloTimeLeft = 60;
  const soloBar = $("#solo-timer-bar");
  const soloText = $("#solo-timer-text");
  const soloContainer = $("#solo-timer");

  soloContainer.classList.add("visible");

  // Reset
  soloBar.style.transition = "none";
  soloBar.style.width = "100%";
  soloBar.classList.remove("warning");
  soloBar.offsetHeight;
  soloBar.style.transition = `width ${SOLO_TIME}ms linear`;
  soloBar.style.width = "0%";

  const startTime = Date.now();

  function updateSoloText() {
    const elapsed = Date.now() - startTime;
    const remaining = Math.max(0, SOLO_TIME - elapsed);
    state.soloTimeLeft = Math.ceil(remaining / 1000);
    soloText.textContent = state.soloTimeLeft + "s";

    if (remaining <= 10000) {
      soloBar.classList.add("warning");
    }

    if (remaining > 0) {
      state.soloTimer = requestAnimationFrame(updateSoloText);
    }
  }
  state.soloTimer = requestAnimationFrame(updateSoloText);

  state.soloGlobalTimer = setTimeout(() => {
    endGame();
  }, SOLO_TIME);
}

function clearSoloTimer() {
  if (state.soloTimer) {
    cancelAnimationFrame(state.soloTimer);
    state.soloTimer = null;
  }
  if (state.soloGlobalTimer) {
    clearTimeout(state.soloGlobalTimer);
    state.soloGlobalTimer = null;
  }
  $("#solo-timer").classList.remove("visible");
}

function onTimeUp() {
  clearRoundTimer();

  const pair = getCurrentPair();
  if (!pair) return;

  state.answered++;
  showFeedback(false, pair.answers[0]);
}

// ── Answer Handling ─────────────────────────────

function submitAnswer() {
  if (state.isShowingAnswer) return;

  const input = $("#answer-input");
  const answer = input.value.trim().toLowerCase();

  if (!answer) return;

  clearRoundTimer();

  const pair = getCurrentPair();
  if (!pair) return;

  state.answered++;
  const isCorrect = pair.answers.some(
    (a) => a.toLowerCase() === answer
  );

  if (isCorrect) {
    const points = getPointValue(pair);
    state.score += points;
    state.correct++;
    if (state.mode === "solo") {
      state.totalPossible += points;
    }
    showFeedback(true);
  } else {
    if (state.mode === "solo") {
      state.totalPossible += getPointValue(pair);
    }
    showFeedback(false, pair.answers[0]);
  }
}

function skipRound() {
  if (state.isShowingAnswer) return;

  clearRoundTimer();

  const pair = getCurrentPair();
  if (!pair) return;

  state.answered++;
  if (state.mode === "solo") {
    state.totalPossible += getPointValue(pair);
  }

  showFeedback(false, pair.answers[0]);
}

function showFeedback(correct, correctAnswer) {
  state.isShowingAnswer = true;

  const feedback = $("#feedback");
  const input = $("#answer-input");
  const card = $("#game-card");

  input.disabled = true;

  if (correct) {
    feedback.className = "feedback correct";
    feedback.textContent = "Correct!";
    card.classList.add("flash-correct");
  } else {
    feedback.className = "feedback wrong";
    feedback.textContent = correctAnswer ? `Answer: ${correctAnswer}` : "Time's up!";
    card.classList.add("flash-wrong");
  }

  updateGameUI();

  setTimeout(() => {
    card.classList.remove("flash-correct", "flash-wrong");
    state.isShowingAnswer = false;
    state.currentIndex++;

    // Check end condition
    if (state.mode === "solo") {
      if (state.currentIndex >= state.words.length) {
        // Reshuffle and continue
        state.words = shuffle(state.words);
        state.currentIndex = 0;
      }
      if (state.soloTimeLeft > 0) {
        showRound();
      }
    } else if (state.currentIndex >= ROUNDS_PER_GAME || state.currentIndex >= state.words.length) {
      endGame();
    } else {
      showRound();
    }
  }, correct ? 800 : ANSWER_DISPLAY_TIME);
}

// ── UI Updates ──────────────────────────────────

function updateGameUI() {
  // Score
  $("#score-value").textContent = state.score;

  // Round counter
  if (state.mode === "solo") {
    $("#round-counter").textContent = `Answered: ${state.answered}`;
  } else {
    const total = Math.min(ROUNDS_PER_GAME, state.words.length);
    $("#round-counter").textContent = `Round ${state.currentIndex + 1}/${total}`;
  }

  // Mode label
  const modeLabels = {
    simple: "Simple",
    double: "Double Flip",
    category: "Category Flip",
    solo: "Solo 60s",
  };
  $("#current-mode").textContent = modeLabels[state.mode] || "";
}

// ── End Game ────────────────────────────────────

function endGame() {
  clearRoundTimer();
  clearSoloTimer();

  showScreen("end");

  const pct = state.answered > 0 ? Math.round((state.correct / state.answered) * 100) : 0;

  $("#final-score").textContent = state.score;
  $("#total-possible").textContent = state.totalPossible;
  $("#accuracy").textContent = `${pct}%`;
  $("#correct-count").textContent = state.correct;
  $("#total-answered").textContent = state.answered;

  // Fun rating
  let rating = "";
  if (pct >= 90) rating = "Opposite Genius! You think backwards brilliantly.";
  else if (pct >= 75) rating = "Flip Master! Your opposite instincts are sharp.";
  else if (pct >= 60) rating = "Quick Thinker! Getting better with every round.";
  else if (pct >= 40) rating = "Warming Up! The flips are starting to click.";
  else if (pct >= 20) rating = "Keep Flipping! Practice makes perfect opposites.";
  else rating = "Just Getting Started! Every genius begins somewhere.";

  $("#fun-rating").textContent = rating;
}

// ── Event Listeners ─────────────────────────────

function init() {
  // Mode buttons
  $("#btn-simple").addEventListener("click", () => startGame("simple"));
  $("#btn-double").addEventListener("click", () => startGame("double"));
  $("#btn-category").addEventListener("click", () => startGame("category"));
  $("#btn-solo").addEventListener("click", () => startGame("solo"));

  // Submit
  $("#btn-submit").addEventListener("click", submitAnswer);
  $("#answer-input").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submitAnswer();
    }
  });

  // Skip
  $("#btn-skip").addEventListener("click", skipRound);

  // End screen buttons
  $("#btn-play-again").addEventListener("click", () => {
    startGame(state.mode);
  });
  $("#btn-change-mode").addEventListener("click", () => {
    clearRoundTimer();
    clearSoloTimer();
    showScreen("title");
  });

  // Show title screen
  showScreen("title");
}

document.addEventListener("DOMContentLoaded", init);
