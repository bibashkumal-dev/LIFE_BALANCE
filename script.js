// ========== 1. SETTINGS ==========
const WATER_GOAL = 8;                                // glasses per day
const MOODS = ["😢", "😕", "😐", "🙂", "😄"];         // mood options

// Shortcut so we don't type document.getElementById every time
const $ = (id) => document.getElementById(id);

// Turn any Date into text like "2026-11-30" using the user's LOCAL time zone
function dateText(d) {
  const m = String(d.getMonth() + 1).padStart(2, "0");  // month is 0-11, so add 1
  const day = String(d.getDate()).padStart(2, "0");
  return d.getFullYear() + "-" + m + "-" + day;
}

// Today's date as text
function today() {
  return dateText(new Date());
}

// Yesterday's date as text
function yesterday() {
  const d = new Date();
  d.setDate(d.getDate() - 1);   // go back one day
  return dateText(d);
}

// ========== 2. DATA ==========
// Load saved data from the browser, or start fresh
let state = JSON.parse(localStorage.getItem("lifebalance")) || {
  date: today(),     // the day this data belongs to
  habits: [],        // list of habits {id, title, done}
  water: 0,          // glasses drunk today
  mood: null,        // chosen mood (0-4) or null
  streak: 0,         // good days in a row
  lastGoodDay: ""    // last date the score was 70 or more
};

// Save the state in the browser (objects must become text)
function save() {
  localStorage.setItem("lifebalance", JSON.stringify(state));
}

// ========== 3. DAILY RESET ==========
// If the saved date is old, it's a new day: reset today's progress
function checkNewDay() {
  if (state.date !== today()) {
    // If yesterday was not a good day, the streak breaks
    if (state.lastGoodDay !== yesterday()) state.streak = 0;

    state.date = today();
    state.water = 0;
    state.mood = null;
    state.habits.forEach(h => h.done = false);  // keep habits, untick them
    save();
  }
}

// ========== 4. LIFE SCORE ==========
function getScore() {
  // Habits: 60 points
  let habitPoints = 0;
  if (state.habits.length > 0) {
    const doneCount = state.habits.filter(h => h.done).length;
    habitPoints = (doneCount / state.habits.length) * 60;
  }
  // Water: 25 points (stops at the goal)
  const waterPoints = (Math.min(state.water, WATER_GOAL) / WATER_GOAL) * 25;
  // Mood: 15 points if a mood is chosen
  const moodPoints = state.mood !== null ? 15 : 0;

  return Math.round(habitPoints + waterPoints + moodPoints);
}

// Update the streak when the score reaches 70+
function updateStreak(score) {
  if (score >= 70 && state.lastGoodDay !== today()) {
    state.streak++;                 // one more good day
    state.lastGoodDay = today();
  }
}

// ========== 5. RENDER (draws everything on screen) ==========
function render() {
  const score = getScore();
  updateStreak(score);

  // --- header and score ---
  $("todayText").textContent = new Date().toDateString();
  $("score").textContent = score;
  $("streak").textContent = state.streak;

  // --- habits list ---
  const list = $("habitList");
  list.innerHTML = "";                          // clear old items
  state.habits.forEach(habit => {
    const li = document.createElement("li");    // create a list item
    if (habit.done) li.classList.add("done");   // crossed-out style

    const label = document.createElement("label");
    const box = document.createElement("input");
    box.type = "checkbox";
    box.checked = habit.done;
    box.style.flex = "none";                    // keep checkbox small
    box.onchange = () => toggleHabit(habit.id); // tick or untick
    label.append(box, " " + habit.title);       // textContent-style, safe from HTML injection

    const del = document.createElement("button");
    del.textContent = "Delete";
    del.className = "delete-btn";
    del.onclick = () => deleteHabit(habit.id);

    li.append(label, del);
    list.append(li);
  });

  // --- water ---
  $("waterText").textContent = state.water + " / " + WATER_GOAL + " glasses";
  $("waterBar").style.width = Math.min(100, (state.water / WATER_GOAL) * 100) + "%";

  // --- mood buttons ---
  const moodBox = $("moodBox");
  moodBox.innerHTML = "";
  MOODS.forEach((emoji, index) => {
    const b = document.createElement("button");
    b.className = "mood-btn" + (state.mood === index ? " selected" : "");
    b.textContent = emoji;
    b.onclick = () => setMood(index);
    moodBox.append(b);
  });

  save();   // save after every redraw so nothing is lost
}

// ========== 6. ACTIONS ==========
function addHabit(e) {
  e.preventDefault();                           // stop the page from reloading
  state.habits.push({
    id: Date.now(),                             // unique id from current time
    title: $("habitInput").value.trim(),
    done: false
  });
  $("habitForm").reset();                       // clear the input
  render();
}

function toggleHabit(id) {
  const habit = state.habits.find(h => h.id === id);  // find the habit
  habit.done = !habit.done;                           // flip true/false
  render();
}

function deleteHabit(id) {
  state.habits = state.habits.filter(h => h.id !== id); // keep all except this one
  render();
}

function changeWater(amount) {
  state.water = Math.max(0, state.water + amount);      // never go below 0
  render();
}

function setMood(index) {
  state.mood = index;
  render();
}

// ========== 7. CONNECT BUTTONS TO FUNCTIONS ==========
$("habitForm").addEventListener("submit", addHabit);
$("waterPlus").addEventListener("click", () => changeWater(1));
$("waterMinus").addEventListener("click", () => changeWater(-1));

// ========== 8. START THE APP ==========
checkNewDay();   // reset if it's a new day
render();        // draw the screen