# Darkstar ICSE Board Command Center

The repository now opens the Board Command Center from `index.html`.

## Features
- Subject-wise chapter tracker and syllabus coverage
- Daily study-session log and cumulative study time
- Test and specimen-paper results
- Separate subject targets and latest marks
- Revision history
- Weakness register with priority and resolution state
- Daily task list
- JSON export/import backup
- Optional private cloud sync using Supabase Auth and Row Level Security

## Cloud setup
1. Create a Supabase project.
2. Open the Supabase SQL Editor and run the contents of `supabase-schema.sql`.
3. In Project Settings → API, copy the Project URL and the public anon/publishable key. Never use a service-role key in the browser.
4. Open the website, choose **Data & sync**, enter the URL and public key, and select **Connect cloud**.
5. Create an account or sign in. If email confirmation is enabled, confirm the email before signing in.
6. Use **Sync now** for the first download/upload. Once signed in, new changes are automatically uploaded.

## Data and privacy
Local data is stored in this browser. Cloud records are scoped to the authenticated Supabase user through row-level security. Export a JSON backup periodically. If using more than one device, sync before switching devices and avoid editing on multiple devices simultaneously; this first version does not perform field-level conflict merging.

## Legacy data
The original marks tracker is preserved at `marks-legacy.html`. On the same browser, its saved subject targets and latest scores are imported into the new Marks module the first time the new app is opened.

## Hosting
Deploy the repository as a static site on GitHub Pages or Vercel. The main entry point is `index.html`.
