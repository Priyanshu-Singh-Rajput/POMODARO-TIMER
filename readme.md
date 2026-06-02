# Pomodoro Timer

A responsive single-screen Pomodoro Timer built using Vanilla HTML, CSS, and JavaScript.

## Features

- Complete Pomodoro workflow with Start, Pause, Resume and Reset controls.
- Automatic Focus ↔ Break session switching with countdown timer and audio notifications.
- Animated progress bar and visual state indicators for Focus, Break and Paused modes.
- Daily focus session history with automatic date-based reset.
---

## Project Structure

```text
Pomodoro-Timer/
│
├── index.html
├── style.css
├── script.js
├── README.md
└── ANSWERS.md
```

---

## How to Run

### Requirements

* A modern web browser (Chrome, Edge, Firefox, etc.)
* Visual Studio Code
* Live Server VS Code extension

### Steps

1. Clone or download the repository.
2. Open the project folder in Visual Studio Code.
3. Right-click `index.html`.
4. Select **Open with Live Server**.
5. The application will open automatically in your default browser.

No additional packages or dependencies are required.

Live Demo: https://priyanshu-singh-rajput.github.io/POMODARO-TIMER
## Usage

### Start Timer

Click **Start** to begin the current session.

### Pause Timer

Click **Pause** to temporarily stop the countdown.

### Resume Timer

Click **Start** again after pausing.

### Reset Timer

Click **Reset** to return the timer to the configured session duration.

### Adjust Durations

Use the duration controls to increase or decrease:

* Focus duration
* Break duration

Changes take effect when the timer is reset.

---

## Session History

Every completed focus session is recorded in the Today's Sessions section.

Example:

```text
✓ 25:00 Focus — 3:42 PM
```

History is stored using Local Storage and remains available after page reloads.

At the beginning of a new day, the stored history is automatically cleared.

## Technologies Used

* HTML5
* CSS3
* JavaScript (ES6)
* Local Storage API

---
## Future Improvements

* Circular progress indicator
* Custom notification sounds
* Dark mode
* Weekly productivity statistics
* Keyboard shortcuts

```
```
