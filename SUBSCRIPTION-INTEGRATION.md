# Science Buzz — Public Subscription Integration

## What changed

- `app.js` now sends homepage subscription requests to `science-buzz-subscriptions`.
- The payload includes `name`, `email` and the `website` honeypot field.
- `index.html` includes the off-screen honeypot field and uses a new cache-busting query for `app.js` and `styles.css`.
- `styles.css` positions the honeypot outside the visible page.
- `DEPLOYMENT.md` documents the separation between public subscriptions and Content Studio publishing.

## What did not change

- `admin/admin.js`, `admin/index.html` and the publisher Worker under `worker/` were not modified.
- `content.json`, the 14 fact article pages, fact images, SEO files, favicon assets and other pages were preserved from the uploaded GitHub ZIP.
- No Cloudflare secrets, D1 migrations or Worker deployments are required for this homepage-only integration.

## Deployment

1. Review the project files.
2. Commit/push the updated website files to the existing `science-buzz` GitHub repository (repository root).
3. Allow GitHub Pages to finish deploying.
4. Open `https://iharshvardhansingh.github.io/science-buzz/` and hard-refresh (`Ctrl+F5`).
5. Submit a new test email address or an address that is currently unsubscribed. Confirm the email and test the unsubscribe link.

## Local `C:\ScienceBuzz` directory

A GitHub ZIP does not include the hidden `.git` folder. If `C:\ScienceBuzz` is a Git clone, extract this ZIP to a temporary folder and copy/overwrite its project files into `C:\ScienceBuzz`, but preserve the existing `.git` folder. Do not delete the whole Git working directory just to install this update. Keep a backup first.
