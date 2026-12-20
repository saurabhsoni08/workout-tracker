\# Workout Tracker



A lightweight, dark-mode workout and progressive overload tracker built with vanilla HTML, CSS, and JavaScript. All data is stored locally in the browser via `localStorage`—no backend or account required.



\## Features



\- \*\*Workout Logging:\*\* Track exercise name, sets, reps, weight (kg), and date.

\- \*\*1RM \& Volume Calculation:\*\* Automatically computes estimated 1-Rep Max (Epley formula) and total set volume.

\- \*\*PR Detection:\*\* Flags new weight and 1RM personal records as you log.

\- \*\*Progress Chart:\*\* Interactive high-DPI canvas chart with exercise filtering.

\- \*\*CSV Export:\*\* Download your full workout history as a properly escaped `.csv` file.

\- \*\*Local Persistence:\*\* Data stays saved across page reloads in `localStorage`.



\## Running Locally



Because the app uses ES modules, serve it over a local HTTP server:



&#x20;   python -m http.server 8000



Then open `http://localhost:8000` in your browser.



\## Running Tests



The project includes 22 unit and integration tests using Node's built-in test runner (no external dependencies):



&#x20;   node --test



\## Project Structure



&#x20;   ├── index.html          # App markup and UI wiring

&#x20;   ├── style.css           # Dark-mode styling

&#x20;   ├── utils/              # Core logic (1RM math, PR detection, CSV export)

&#x20;   └── test/               # Unit and integration tests

