1. How to run
The application is built using vanilla HTML, CSS, and JavaScript without any external build tools or package managers.

To run locally: Download or clone the repository, extract the files, and open index.html directly in any modern web browser.

Live Demo: https://priyanshu-singh-rajput.github.io/POMODARO-TIMER

2. Stack & design choices
I chose vanilla HTML, CSS, and JavaScript. My core engineering experience is more focused on backend logic and scripting, so I intentionally used this assessment to build fundamental frontend skills from the ground up over a rapid learning sprint, rather than relying on a framework like React that abstracts the DOM.

For visual and interaction decisions:

The Card Layout: I utilized a distinct card-based layout with a soft drop-shadow (box-shadow) and a warm background for the main viewport. This separates the timer interface from the background, centering the user's focus strictly on the task at hand.

Tactile Controls: I intentionally designed the time settings using explicit + and - buttons rather than standard number input fields. This prevents users from typing invalid characters, keeps the interface uniform, and provides a more tactile, deliberate interaction when adjusting intervals.

State-Driven Color Mapping: I directly linked the background colors of the timer state badge and progress bar to the application's state engine. They transition to green for active/break states and revert to orange strictly upon reset, providing an immediate, unambiguous visual cue of the current mode.

3. Responsive & accessibility
On a standard 1440px laptop, the application sits centrally in the viewport. For mobile responsiveness (like a 360px-wide phone), I applied percentage-based widths to the main containers (e.g., width: 90%; max-width: 550px; on the session history). This ensures the application scales down fluidly without overflowing the screen horizontally.

Accessibility Handled: I implemented CSS keyboard navigation focus states (outline: 3px solid #333) on all interactive control buttons. This ensures users relying on keyboard navigation (Tab key) can clearly see which action is currently targeted.

Accessibility Skipped: I knowingly skipped implementing comprehensive ARIA live regions for the ticking countdown clock.

4. AI usage
I used Gemini extensively as a pair-programming tutor to learn HTML/CSS structuring and to architect the JavaScript state machine.

Specifically, I asked Gemini to generate the core setInterval countdown logic and the localStorage implementation for the session history.

5. Honest gap
The primary gap in my submission is the modularity of the code structure and styling. Currently, the JavaScript logic exists entirely in the global scope within a single script file, and styles are hardcoded.