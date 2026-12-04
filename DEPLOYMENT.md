# Deployment ownership and preview

The user (sunnyteehee) is the sole owner of this report. Use only their verified GitHub and Vercel accounts. An existing browser login, repository namespace or deployment URL does not authorize using another person's account. Do not publish to or modify the legacy hosting scope; the user confirmed it belongs to someone else. Do not rename another person's workspace to imply ownership.

## Verified destination — 4 December 2026

- GitHub: https://github.com/sunnyteehee/superteam-black-impact-report
- Repository owner: sunnyteehee; repository ID: 1482921042.
- Vercel user: sunnyteehee.
- Vercel workspace: sunny / sunny-83e5.
- Vercel team ID: team_jOtZ4Kz7oqjBmZ24sMuywXtL.
- Current request: online preview for review. Do not update the main website until the user approves.
- The previous production website remains unchanged during this migration.

## Build

- Node: 24.x; package manager: pnpm 10.19.0.
- Install: pnpm install --frozen-lockfile.
- Build: pnpm build.
- Framework preset: Other (null), static Next.js export.
- Output: out/. Configuration: vercel.json.
- No environment variables, database or secrets are required.

Before every deployment verify the authenticated user, team, project, commit and preview target. Verify READY and actual page content before sharing a URL. Never use an old project ID or hosting metadata as a default destination.
