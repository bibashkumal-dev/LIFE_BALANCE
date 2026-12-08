# 🌿 LifeBalance: A Daily Habit and Wellness Tracker

**Author:** [Your Full Name]
**Student ID:** [Your Student ID]
**Course:** Web Development (HTML, CSS, JavaScript)

---

## 📖 Project Description

LifeBalance is a single-page web application that helps people build a healthier daily routine. Users add their own daily habits (for example exercise, reading, or sleeping on time), track how many glasses of water they drink, and record their mood. The app combines everything into a **Life Score out of 100** and keeps a **streak** of consecutive good days. All data is saved in the browser using `localStorage`, and today's progress resets automatically every new day while the habit list is kept.

## ✨ Features

- 🌟 **Hero section**: welcome area with a tagline and a button that scrolls to the tracker
- ✅ **Habit checklist**: add, tick, untick and delete daily habits
- 💧 **Water tracker**: + and − buttons with an animated progress bar (goal: 8 glasses)
- 😊 **Mood picker**: choose how you feel using 5 emoji buttons
- 🎯 **Life Score**: calculated live out of 100
- 🔥 **Streak counter**: counts days in a row with a score of 70 or more
- 🔄 **Automatic daily reset**: progress resets on a new day, habits stay
- 💾 **Saved progress**: data stays after refreshing or closing the browser
- 📱 **Responsive design**: works on desktop and mobile screens

## 🧮 How the Life Score Works

| Part | Maximum points | How it is calculated |
|---|---|---|
| Habits | 60 | Share of habits completed today |
| Water | 25 | Glasses drunk out of the 8-glass goal |
| Mood | 15 | Given when a mood is selected |

A day with a score of **70 or more** counts as a good day and adds to the streak.

## 🛠️ Technologies Used

- **HTML5**: page structure and form
- **CSS3**: layout (Flexbox), gradients, animations, media queries
- **JavaScript (ES6)**: DOM manipulation, events, array methods, Date object
- **localStorage**: saving data in the browser (no server or database needed)

## 📁 Project Structure

```
LifeBalance/
├── index.html      # page structure
├── style.css       # design and layout
├── script.js       # all the logic (habits, water, mood, score, streak, reset)
├── README.md       # this file
└── screenshots/    # screenshots of the app
```

## ▶️ How to Run the Project

1. Download or clone this repository:
   ```
   git clone https://github.com/YOUR-USERNAME/LifeBalance.git
   ```
2. Open the `LifeBalance` folder.
3. Double-click `index.html` to open it in a web browser (Chrome recommended).
4. No installation is required.

## 🧪 How to Test

1. Add 3 habits and tick them.
2. Add water glasses with the **+** button and pick a mood. Watch the Life Score rise.
3. Refresh the page. Everything is still saved.
4. To test the daily reset, open DevTools (F12), go to **Application → Local Storage**, change the saved `date` to an older day, and refresh. The habits will untick and today's water and mood will reset.

## 📸 Screenshots

| Add habits | Final score | Daily reset |
|---|---|---|
| ![Habits added](screenshots/2_three_habits_added.png) | ![Final score](screenshots/5_mood_picked_final_score.png) | ![Daily reset](screenshots/7_after_daily_reset.png) |

## 🚀 Future Improvements

- Dark mode toggle
- Weekly history chart
- Sleep-hours tracker
- Motivational quote of the day

## 📄 License

This project was created for educational purposes as part of a university course.