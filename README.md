# Darkstar ICSE Board Command Center

The main entry point is `index.html`, which opens `command-center.html`.

## Features
- Subject-wise chapter tracker and syllabus coverage
- Daily study-session log and cumulative study time
- Test and specimen-paper results
- Subject marks targets and latest marks
- Revision history
- Weakness register with priority and resolution state
- Daily task list
- JSON export/import backup
- Private GitHub cloud storage through a Vercel server-side API

## GitHub cloud storage setup

This version stores one private JSON backup at `data/board-state.json` in this repository. The GitHub token is used only by the server-side API; it must never be placed in browser code.

1. Import this repository into Vercel and deploy it. GitHub Pages alone cannot run the `api/state.js` server endpoint.
2. In GitHub, create a fine-grained personal access token restricted to this repository only. Grant **Contents: Read and write**. Do not grant unrelated permissions.
3. In Vercel → Project → Settings → Environment Variables, add:
   - `GITHUB_TOKEN`: the fine-grained token
   - `GITHUB_REPO`: `Darkstar637/Marks-Tracker`
   - `SYNC_PASSWORD`: a long, unique password used only for this app's sync endpoint
4. Apply the variables to the Production environment (and Preview only if needed), then redeploy.
5. Open the deployed app → Data & sync. Enter the same sync password on each of your devices and press **Connect & sync**.
6. After the first connection, edits are automatically uploaded after a short delay. Use **Connect & sync** on another device to load or compare the cloud copy.

Keep the sync password private. Never paste the GitHub token into the website, a chat, a public issue, or a source file. If a token is exposed, revoke it in GitHub immediately and create a new one.

## Data and conflict behavior
- Browser data is kept locally and exported backups are available.
- The cloud endpoint stores a single JSON snapshot in the repository.
- When a newer cloud snapshot is detected, the app asks before replacing local data.
- This first version is designed for one person and sequential device use. Sync from one device before editing on another; simultaneous edits are not merged field by field.

## Legacy
The original marks page is preserved as `marks-legacy.html`. Existing browser-saved marks are migrated when the new app first opens in that browser.
