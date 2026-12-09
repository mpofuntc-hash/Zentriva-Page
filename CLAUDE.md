# Zentriva-Page

Guidance for Claude Code in this repository. GitHub Copilot follows the same rules in `.github/copilot-instructions.md`.

## What it is
Zentriva main page (May 2026): a landing page with a module request form backed by an Azure Function. Older than the Zentriva site.

## Stack
Static HTML/CSS/JS on Azure Static Web Apps (`staticwebapp.config.json`, GitHub Actions workflow), Azure Function `api/request-module`.

## Runtime and package manager
- Runtime: Node.js for the Azure Function
- Package manager: None

## Commands (run from the repo root unless stated)
```powershell
# Preview
npx serve "Zentriva Main Page"

# Deploy
Push to main; the Azure Static Web Apps workflow deploys it
```

## Key folders
- `Zentriva Main Page/`: the site
- `Zentriva Main Page/api/request-module/`: Azure Function
- `flagship/docs/AZURE_BLUEPRINT.md`

## Conventions
- The folder name has spaces: quote it in commands.
- Never print, commit or guess secrets. `.env` files stay out of git; add new variable names to `.env.example` with empty values.
- Ask the owner before deleting files, changing behaviour users rely on, or pushing.

## Environment variables (names only; values live in `.env`, never in git)
Template: `.env.example` (copy it to `.env` and fill in the values).

- `MODULE_REQUEST_WEBHOOK_SECRET`
- `MODULE_REQUEST_WEBHOOK_URL`

## Last worked on
- 2026-05-28: Add files via upload
- 2026-05-27: ci: add Azure Static Web Apps workflow file on-behalf-of: @Azure opensource@microsoft.com
- 2026-05-27: Add files via upload
