# Single-page developer portfolio

This responsive portfolio introduces Jason's skills and six front-end projects. Each project card links to a live demo and its source code on GitHub. The portfolio is based on the [Frontend Mentor challenge](https://www.frontendmentor.io/challenges/singlepage-developer-portfolio-bBVj2ZPi-x).

[GitHub repository](https://github.com/jonghwascript/single-page-developer-portfolio) · [GitHub Pages site](https://jonghwascript.github.io/single-page-developer-portfolio/)

## Table of contents

- [Screenshot](#screenshot)
- [Run locally](#run-locally)
- [Features](#features)
- [What I learned](#what-i-learned)
- [GitHub Pages deployment](#github-pages-deployment)
- [Author](#author)

## Screenshot

![Portfolio page showing Jason's profile and project cards](./screenshot.jpg)

## Run locally

Clone or download the repository and open [index.html](./index.html) in your browser. The site uses plain HTML, CSS, and JavaScript and runs without a build step.

## Features

- **Project browsing** — The card layout adapts to the screen width. On wide screens with hover support, the project links appear over the preview when you hover over a card or tab to one of its links.
- **Keyboard navigation** — Press Tab at the top of the page to reveal the “Skip to main content” link. Press Enter to jump past the header.
- **Contact form validation** — Submitting the form with an empty name, email, or message, or with an invalid email address, moves focus to an error summary. Each error links to the field that needs attention. [Form validation script](./contact.js)

## What I learned

### Why the project card has three rows

With Codex, I traced the desktop layout before and after hovering over a card. The preview and both links share the first cell through `grid-area: 1 / 1`. With one column, the browser originally placed the title and technology list into the next two available rows. I added `grid-row: 2` to the title and `grid-row: 3` to the technology list, with comments explaining each placement. The rows themselves are still implicit because the card has no `grid-template-rows` declaration. [Project card styles](./index.css)

Hovering over the card or moving keyboard focus to a link inside it darkens the preview and reveals both links. The card has the same three rows before and after that interaction.

### How the skip link becomes visible

The skip link sits above the viewport but remains reachable with Tab. When it receives focus, `.skip-link:focus` removes the transform and brings the link into view. Pressing Enter follows its `#main-content` target, so keyboard users can bypass the header. [Page markup](./index.html)

## GitHub Pages deployment

In the repository's **Settings → Pages**, select **GitHub Actions** as the deployment source. Once the workflow is on GitHub, a push to `main` triggers deployment. The workflow copies `index.html`, `index.css`, `contact.js`, and `assets/` into the directory published by Pages. [Deployment workflow](./.github/workflows/pages.yml)

## Author

Jason · [GitHub profile](https://github.com/jonghwascript)
