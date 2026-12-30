# CampusDash TV

A student dashboard designed for Fire TV, Smart TVs, and desktop browsers. Navigate with a remote or keyboard, check study tools and academic trackers, and use browser speech controls.

[Live demo](https://campus-dash-tv.onrender.com/) · [Source code](https://github.com/code-with-rajatkapoor/campus-dash-tv)

![CI](https://github.com/code-with-rajatkapoor/campus-dash-tv/actions/workflows/ci.yml/badge.svg?branch=main)

## Highlights

- Spatial keyboard and TV remote navigation
- Attendance and exam trackers, notes, and C programming flashcards
- Pomodoro timer with procedurally generated rain audio
- Browser speech input and keyword-based study responses
- Four display themes for large screens

> Voice input depends on browser support and microphone permission. Assistant responses use simple keyword matching; they do not call a live AI service.

## Run locally

**Requirements:** Node.js 20 or newer.

```bash
git clone https://github.com/code-with-rajatkapoor/campus-dash-tv.git
cd campus-dash-tv
npm ci
npm start
```

Open <http://localhost:5000>. The server uses `PORT` if set, and writes dashboard data to `data.json` in the project directory by default. Set `DATA_DIR` to choose another data directory.

## Keyboard controls

| Key | Action |
| --- | --- |
| Arrow keys | Move between dashboard cards |
| Enter | Open the selected card or flip a flashcard |
| T | Cycle display themes |
| P | Start or pause the Pomodoro timer |
| V | Start voice input |

## Tests

Run the API tests with Node's built-in test runner:

```bash
npm test
```

GitHub Actions runs these tests on pushes and pull requests to `main`.

## Screenshot

<img width="100%" alt="CampusDash TV dashboard" src="https://github.com/user-attachments/assets/70dc344f-f751-4bf3-a685-e7f12fda5072" />

## License

MIT. See [LICENSE](LICENSE).
