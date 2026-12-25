# Ranjith Natarajan - Portfolio

A personal portfolio website built with plain HTML5, CSS3 and JavaScript. No framework and no build step.

## Folder structure

```
ranjith-portfolio/
├── index.html        The page and all its sections
├── css/
│   └── style.css     All styling, dark and light mode, animations
├── js/
│   └── script.js     Your details (CONFIG) and all interactions
├── assets/
│   └── profile.jpg   Your profile photo
└── README.md         This file
```

## Run it in VS Code with Live Server

1. Install VS Code from https://code.visualstudio.com
2. Open VS Code, then File > Open Folder and choose the `ranjith-portfolio` folder.
3. Open the Extensions panel (Ctrl+Shift+X), search for "Live Server" by Ritwick Dey and click Install.
4. Right-click `index.html` in the file list and choose "Open with Live Server".
5. Your browser opens the site at http://127.0.0.1:5500. It reloads each time you save a file.

To stop it, click "Port: 5500" in the blue bar at the bottom of VS Code.

## Change your details

Open `js/script.js`. At the top is a block called `CONFIG`:

- `github`, `linkedin`, `email` are already filled in.
- `phone`: add your number to show it in the contact section.
- `resume`: copy your resume PDF into the `assets` folder and write `"assets/resume.pdf"`. The Download Resume button then appears.

Anything left empty is hidden on the site, so no fake link is ever shown.

## Change your projects

Open `index.html` and find the comment "HOW TO EDIT A PROJECT". For each project:

- Edit the name, description and technology badges.
- Add your links in `data-github=""` and `data-demo=""`. The Source Code and Live Demo buttons appear once a link is added.
- To show a real screenshot, save it in `assets` and replace the `<div class="mock ...">` block with
  `<img src="assets/project-1.jpg" alt="Project name screenshot" />`.

## Other edits

- Photo: replace `assets/profile.jpg` with another square photo of the same name.
- College name and years: edit the Education section in `index.html`.
- Colors: change `--blue`, `--purple` and `--cyan` at the top of `css/style.css`.
- Typing words: change `TYPING_WORDS` in `js/script.js`.

## About the contact form

A plain HTML site has no server to send email. When a visitor presses Send Message, their own email app opens with the message addressed to you and ready to send.
