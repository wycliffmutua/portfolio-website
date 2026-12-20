# Wycliff Mutua portfolio

Personal portfolio built with plain HTML, CSS and JavaScript. No build step: open `index.html` or host the folder on GitHub Pages.

## Structure
- `index.html` page content
- `style.css` theme (colours and fonts are CSS variables at the top of the file)
- `script.js` mobile menu and project filters
- `fonts/` self-hosted Bricolage Grotesque and Newsreader
- `images/` project screenshots and portrait
- `projects/todo/` the to-do list app

## Add a project
1. Save a screenshot in `images/`.
2. In `index.html`, copy an `<article class="project">` block inside `.projects`.
3. Set `data-type` to `web` or `email`, change `--stage` to a background colour that suits the project, then edit the text, links and image.
4. For a new category, add a matching `<button class="filter" data-filter="...">`.
