# ehtisham-ayaan.github.io

Portfolio of Ehtisham Rehman, software and systems engineer moving into infrastructure and industrial security.

Live site: https://ehtisham-ayaan.github.io/

## How it is built

Plain HTML, CSS and JavaScript. There is no framework, build step, backend or GitHub Actions workflow.

```
index.html                      All page content and search metadata
css/site.css                    All styles. Colors and spacing are variables at the top
js/site.js                      Mobile menu, timeline, current section, screenshot viewer
img/icons.svg                   Icon sprite: Lucide (ISC) and Simple Icons (CC0)
img/site/                       Portrait, optimized screenshots, link preview image
img/portfolio/                  Full-size screenshots opened by the viewer
fonts/                          Archivo (OFL)
cv/                             Source of the CV PDF
Ehtisham_Rehman_Security_CV.pdf The CV that the site links to
Ehtisham_Ur_Rehman_Resume.pdf   Same CV under its old name, for links shared earlier
```

The other files in `css/`, `js/`, `img/` and `webfonts/`, and `Ehtisham_Backend_Focused_SE.pdf`, come from older versions. The page doesn't load them.

## Preview on your computer

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Update the Industrial Security Lab

Each topic in the `#lab` section of `index.html` has a class and a label. Change `learn` and "Learning" to `research` and "Research", or to `pro` and "Built", when there is something to show, and add a link to it.

## Publish

1. In the repository's **Settings > Pages**, set the source to **Deploy from a branch**, with `main` and `/ (root)`.
2. Merge or push to `main`. GitHub Pages publishes it, usually within a couple of minutes.
3. To undo a release, revert its merge commit on `main`.
