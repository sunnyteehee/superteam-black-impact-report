# Deployment ownership and preview

The user (sunnyteehee) is the sole owner of this report. Use only their verified GitHub and Vercel accounts. An existing browser login, repository namespace or deployment URL does not authorize using another person's account. Do not publish to or modify the legacy hosting scope; the user confirmed it belongs to someone else. Do not rename another person's workspace to imply ownership.

## Verified destination — 4 December 2026

- GitHub: https://github.com/sunnyteehee/superteam-black-impact-report
- Repository owner: sunnyteehee; repository ID: 1482921042.
- Vercel user: sunnyteehee.
- Vercel workspace: sunny / sunny-83e5.
- Vercel team ID: team_jOtZ4Kz7oqjBmZ24sMuywXtL.
- Vercel project: superteam-black-report (prj_vATTfJOU27vvxsjMw7eonW6vgcKF).
- Current request: user explicitly approved the production release on 4 December 2026. Production was verified publicly accessible at the default production domain without changing access protection.
- The previous website in another person's account remains untouched. The new production website is in Sunny's verified project.

## Build

- Node: 24.x; package manager: pnpm 10.19.0.
- Install: pnpm install --frozen-lockfile.
- Build: pnpm build.
- Framework preset: Other (null), static Next.js export.
- Output: out/. Configuration: vercel.json.
- No environment variables, database or secrets are required.

Before every deployment verify the authenticated user, team, project, commit and preview target. Verify READY and actual page content before sharing a URL. Never use an old project ID or hosting metadata as a default destination.

The first preview uses a direct API deployment that downloads the immutable public source archive at commit 96bbad6fb9ae85b1a8d5ce90ba02bfe3252270e6 from the user-owned repository. It pins pnpm 10.19.0 explicitly during installation and builds out/. Git integration is not installed on this new Vercel account yet; pushes do not automatically deploy this project. Do not claim automatic GitHub-to-Vercel synchronization until the user connects the GitHub integration. API target staging denotes the review preview.

Production release: dpl_BrZKpeJbBKW7cP8CYdEfQ2HcEURZ, source commit 442c7e88ef6979923fecbdd41703c17c2bfb7ec7 from sunnyteehee/superteam-black-impact-report main. Target production, project superteam-black-report. Status READY. The default production domain is already public with the existing protection settings; the rejected SSO change is unnecessary and was not applied. Preserve existing SSO settings.

Public production URL: https://superteam-black-report-preview.vercel.app/ (the default domain retains the initial preview project name; it now serves the approved PRODUCTION deployment). Verified HTTP 200 without cookies, login, or a share token, including Watch their stories and View all 36 mentors. The scoped sunny-83e5 deployment alias still requires authentication; share the public production domain above.
