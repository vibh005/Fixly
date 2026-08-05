# Fixly — Home Services Booking UI (College Project)

A multi-page home services booking interface built with **plain HTML5, CSS3 and vanilla JavaScript** — no frameworks, no build tools. Built as an academic front-end project to demonstrate DOM manipulation, form validation, responsive layout and client-side state.

## Features

- Landing page with a search bar, service categories, a "how it works" section and popular services
- Full services catalog (`services.html`) with category filter chips, live search, and URL query params (`?cat=plumbing`, `?q=ac+repair`)
- Booking modal with form validation (name, phone, address, date, time slot) and a confirmation screen; bookings are saved to `localStorage`
- Login / sign up page with tabbed forms and client-side validation
- Contact page with form validation and an FAQ accordion
- Mobile-friendly navigation and subtle scroll-reveal animations
- No dependencies beyond Google Fonts and Font Awesome (loaded via CDN)

## Project structure

```
├── index.html
├── services.html
├── contact.html
├── login.html
├── style.css
├── script.js
└── README.md
```

## Running locally

No build step required. Either open `index.html` directly in a browser, or serve the folder locally:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Deploying to GitHub Pages

1. Create a new GitHub repository and push this folder to it:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Fixly home services booking UI"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<repo-name>.git
   git push -u origin main
   ```
2. On GitHub, go to **Settings → Pages**.
3. Under **Source**, select the `main` branch and `/ (root)` folder, then save.
4. Your site will be live at `https://<your-username>.github.io/<repo-name>/` within a minute or two.

## Notes

- All service data lives in `script.js` (`SERVICES`, `CATEGORIES` arrays) — edit these to add or remove services.
- There is no backend. Bookings and the contact form are handled entirely client-side; bookings persist in `localStorage` for demo purposes only.
- This is a portfolio/academic project — the "company," pricing and contact details are placeholders, not a real business.
