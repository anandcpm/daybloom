# Daybloom

Daybloom is a daily habit tracker with a weekly grid and a progress bar for today.
Drag the handle beside a habit up or down, or focus it and press the up or down arrow key. Your order is saved across weeks and reloads.
Select a square to toggle a check-in, or select a habit name to edit it.
Deleting a habit also deletes its check-in history after confirmation.

## Run locally

From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1 --directory docs`
and open [Daybloom](http://127.0.0.1:8000). The app runs without a build step.

Habits and check-ins stay in this browser's local storage under `daybloom`.
Changing the host, port, or browser profile gives you a separate history.
Clearing site data removes that history.

## Source files

- `docs/index.html` contains the page structure, landscape illustration, and habit dialog.
- `docs/styles.css` defines the desktop and mobile layouts.
- `docs/app.js` renders the week, handles edits and check-ins, and saves progress.

## Formatting

With Node.js and npm installed, run `npm ci` to install the pinned Prettier version.
Use `npm run format` to format files and `npm run format:check` to check them.

In VS Code, open the repository folder and install the recommended
[Prettier extension](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode).
Workspace settings enable formatting on save using `.prettierrc`.

## GitHub Pages

GitHub Pages publishes [Daybloom](https://anandcpm.github.io/daybloom/) from
the `docs/` folder on `main`. The empty `docs/.nojekyll` file tells Pages to
serve the static files directly. Put new site assets in `docs/` and use
relative paths so they load under `/daybloom/`.

## Link previews

After deployment, paste [the production URL](https://anandcpm.github.io/daybloom/)
into a new iMessage and WhatsApp chat and a Slack draft with link previews enabled.
Check the title, description where shown, and artwork. The logo and headline should
remain visible in a square crop. Enter the same URL in
[LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/) to refresh LinkedIn’s preview.

Platforms cache older previews independently. If a preview looks stale, open
[the image](https://anandcpm.github.io/daybloom/og-image.png) directly and check
the page source before retrying. Keep the absolute URLs in `docs/index.html`
in sync with the PNGs in `docs/` when changing the artwork or deployment path.
