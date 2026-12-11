# Monish Piraimudi — Research Portfolio

A static GitHub Pages portfolio focused on predictive maintenance, time-series foundation models, small language model agents, and intelligent control for physical systems.

## Pages

- `index.html` — introduction, four featured projects, experience, publications, education, and contact.
- `project-predictive-maintenance.html` — TSFM forecasting and grounded SLM-agent research.
- `project-lpbf-spatter.html` — real-time L-PBF infrared-video monitoring.
- `project-emio-control.html` — implicit imitation learning and soft-robot control.
- `project-undergraduate-research.html` — three first-author undergraduate publications.
- `resume.html` — skills-first, print-friendly one-page resume.
- `memo.html` — justification memo addressed to Recruitia Jobness.

The four project case studies explicitly document social value, objectives, methods, individual contributions, results, and evaluation. Quantitative claims come from the supplied resume, research presentations, and publisher DOI metadata.

## Technology

The site uses HTML, CSS, and vanilla JavaScript with local images and SVG figures. There is no build step or package installation. Internal links use relative paths for GitHub Pages compatibility.

## Run locally

From this directory, run:

```text
python -m http.server 8000
```

Open `http://localhost:8000`. To create a one-page PDF resume, print `resume.html` using US Letter paper and the included print styles.

## Deploy

The site is designed for the `main` branch and repository root. In GitHub, open **Settings → Pages**, select **Deploy from a branch**, then choose `main` and `/ (root)`.
