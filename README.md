# Monish Piraimudi — Engineering Portfolio

A production-ready static portfolio for additive manufacturing research, process monitoring, advanced materials, and intelligent manufacturing systems.

## What is included

- `index.html` — responsive single-page portfolio with Hero, About, Experience, Projects, Research, Education, and Contact sections.
- `resume.html` — print-friendly one-page resume view.
- `memo.html` — one-page design justification memo addressed to Professor Wolfe.
- `style.css` — all responsive styling, dark/light theme variables, print rules, and shared document styles.
- `site.js` — minimal JavaScript for the mobile menu and theme toggle.
- `assets/media/` — lightweight SVG project visuals that work without a build step.
- `assets/Monish-Piraimudi-Resume.pdf` — downloadable source resume PDF.

The site uses only HTML, CSS, vanilla JavaScript, and local SVG assets. There is no npm install, bundler, or compilation step.

## Run locally

From this folder, start any simple local server. For example, with Python installed:

```text
python -m http.server 8000
```

Then open `http://localhost:8000` in a browser. Opening `index.html` directly also works, but a local server is closer to the GitHub Pages environment.

## Publish on GitHub Pages

1. Create or sign in to a GitHub account at [github.com](https://github.com/).
2. Select **New repository**. Use a name such as `monish-piraimudi-portfolio`. Choose Public, and do not add a second README if you are uploading this folder.
3. In this folder, initialize Git and commit the site:

   ```text
   git init
   git add .
   git commit -m "Create additive manufacturing portfolio"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/monish-piraimudi-portfolio.git
   git push -u origin main
   ```

   Replace `YOUR-USERNAME` and the repository name with your own values.

4. In the GitHub repository, open **Settings → Pages**.
5. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose `main` and the `/ (root)` folder, then select **Save**.
6. Wait for the Pages workflow to finish. GitHub will display the live URL in the Pages settings panel. For a project repository it will normally look like `https://YOUR-USERNAME.github.io/monish-piraimudi-portfolio/`.

All internal links and assets use relative paths, so the site works from that repository subpath without any URL rewrites.

## Updating the site

Edit the text in `index.html`, `resume.html`, or `memo.html`, replace the SVGs in `assets/media/` if you create new project graphics, then run:

```text
git add .
git commit -m "Update portfolio content"
git push
```

GitHub Pages will redeploy automatically after the push.
