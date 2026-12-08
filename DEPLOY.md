# Previewing and deploying the upgrade

**Your live site is not affected by this project until you take Step 3 below.**

## How your live site deploys today

The workflow `.github/workflows/deploy.yml` in your repository does **not** publish the files at the top of the repository. It unzips `kingdom-love-portfolio-social-links-updated.zip` and publishes the `kingdom-love-portfolio/` folder inside it. This upgrade leaves that workflow exactly as it was.

So even if you upload these upgraded files to your repository, the live site keeps showing the old version until you switch the workflow in Step 3.

## Step 1: Review locally (recommended)

```
python3 preview-server.py
```
Then open http://localhost:8000. To see the intro again, open http://localhost:8000/?intro

## Step 2 (optional): Staging site on GitHub

This gives you a real web address to review on your phone, without touching the live site.

1. On GitHub, create a **new** repository, for example `kingdom-creatives-preview`. Public is required for free GitHub Pages.
2. Upload everything from this project into it: **Add file → Upload files**. Drag in all the files and folders.
3. In that new repository, open `deploy/deploy-from-root.yml` and copy its contents. Then create the file `.github/workflows/deploy.yml` (replacing it if it exists) with those contents and commit.
4. Go to **Settings → Pages → Build and deployment → Source: GitHub Actions**.
5. After about a minute, the preview is live at
   `https://kingdomlove74-ops.github.io/kingdom-creatives-preview/`

Delete this staging repository once you've approved the upgrade.

## Step 3: Go live (only after you approve)

In your **main** repository (`kingdomlove74-ops.github.io`):

1. Upload all files and folders from this project, replacing the existing ones. Each video is under 25 MB, so the GitHub website accepts them.
2. Replace the contents of `.github/workflows/deploy.yml` with the contents of `deploy/deploy-from-root.yml` and commit. **This is the step that publishes the new site.**
3. Delete the old `kingdom-love-portfolio-social-links-updated.zip` from the repository. It's no longer used, and keeping it would leave a 25 MB file publicly downloadable.
4. Open the **Actions** tab and wait for the green tick, then visit https://kingdomlove74-ops.github.io/

### To undo
Restore the previous `deploy.yml` (open the file → **History** → previous version → copy it back) and keep the old ZIP in the repository. The old site redeploys automatically.

## After going live
Future updates need only `content.js` and new files in `assets/`. No ZIP is required.
