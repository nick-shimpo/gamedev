# Action Queue Prototype

A minimal static browser prototype for Issue #1: a visible action queue that advances one step at a time.

## How to run

Open `index.html` directly in a browser, or serve the repository folder with any simple static server.

For example, with Python installed:

```sh
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## GitHub Pages deployment

This prototype is ready to deploy from the repository root on the `main` branch with GitHub Pages. The page uses only static files (`index.html`, `styles.css`, and `script.js`) and relative asset paths, so no build step is required. The `.nojekyll` file disables Jekyll processing for the static site.

## How to use

- The queue is visible as soon as the page opens.
- Click **Advance Queue** to resolve the top action.
- The resolved action appears in the **Last resolved** area.
- The remaining entries move up and a new random action is appended to the bottom.
