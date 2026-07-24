# QuadGen Wireless Solutions — Awareness Training Portal

This folder contains the complete employee awareness training portal:

- **index.html** — the main page (login, home, both training modules, quizzes, certificates)
- **styles.css** — all styling
- **app.js** — all interactive logic (login, topic navigation, quizzes, scoring, certificate generation)
- **logo.png** — the QuadGen Wireless Solutions logo used throughout the portal

## How to view it locally

Just double-click `index.html` and it will open in your default web browser. No installation or server required.

## How to make it publicly available to employees

Upload all four files (keeping them together in the same folder) to any standard web host, for example:

- Your company's web server or intranet
- Netlify, Vercel, or GitHub Pages (drag-and-drop deploy)
- Any shared hosting / static site service

Once uploaded, share the resulting URL with employees. The portal works entirely in the browser — no database or backend is required for the current version.

## Notes and limitations

- **Login is for identification only.** The name, employee ID and email entered are not verified against a company directory — they exist so they can be printed on the completion certificate. If you need real authentication, that requires a backend to be added.
- **No data is saved between browser sessions.** Quiz answers, scores, and login state reset if the page is refreshed or closed. To track completions across employees over time (e.g. an admin dashboard of who has passed), a database and server-side component would need to be built — let me know if you'd like help scoping that out.
- **Certificates** are generated in-browser and can be saved as a PDF using the "Print / save as PDF" button on the certificate screen (this uses the browser's built-in print-to-PDF).

## Assessment pass marks

- Compliance & Workplace Conduct Awareness: 15 questions, pass mark 10/15
- Cyber Security Awareness: 25 questions, pass mark 20/25
