# Vercel + private GitHub repo

After making this repository private, confirm both Vercel projects can still deploy from GitHub.

## Checklist

1. **GitHub → Settings → Applications** — ensure the Vercel GitHub App has access to this private repository.
2. **Blog Vercel project** (`interittus13.in`, root `/`) — Project Settings → Git → reconnect if deploys fail after visibility change.
3. **Waline Vercel project** (root `waline/`) — same re-authorization step.
4. **Hobby plan note:** Vercel Hobby supports private repos when the GitHub integration is authorized for that repo. Team plans have broader private-repo support.
5. **Smoke test:** push an empty commit to `main` and confirm preview + production builds succeed for both projects.

## If deploys break

- Reinstall or re-authorize the Vercel GitHub integration for the `Interittus13` org/user.
- In each project, verify the correct repo and production branch (`main`) are selected.
- Waline project must keep **Root Directory** set to `waline`.
