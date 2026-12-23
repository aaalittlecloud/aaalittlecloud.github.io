# aaalittlecloud.github.io

Static personal site for [aaalittlecloud](https://github.com/aaalittlecloud), built with plain HTML/CSS/JS and deployed by GitHub Actions. No bundler, no runtime dependencies, no external requests.

## Structure

```text
public/
  index.html          page markup
  assets/style.css    layout and light/dark colors
  assets/data.js      project list (edit this to update cards)
  assets/main.js      renders cards and copyright year
.github/workflows/deploy.yml
```

## Editing

Edit files under `public/` and push to `main`. The workflow uploads `public/` and deploys it with `actions/deploy-pages`.

In **Settings → Pages → Build and deployment**, set **Source** to **GitHub Actions** (once per repository).
