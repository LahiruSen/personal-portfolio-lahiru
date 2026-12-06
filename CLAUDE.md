# Notes for Claude

Personal portfolio site for Lahiru (Liam) Senevirathne, live at https://lahirusenevirathne.com.

- It's a static site with no backend, hosted on Cloudflare Workers (static assets).
- Every merge to `main` deploys to production automatically: Cloudflare runs `yarn run build`, then `npx wrangler deploy`.
- Yarn 1 is pinned through `packageManager` in `package.json`. Don't switch package managers, and keep `yarn.lock` in sync.
- `wrangler.jsonc` must point at the folder the build actually writes to.

## Working in this repo

- **Never commit automatically.** Make the changes, leave them uncommitted, and summarise what changed. The owner reviews and commits.
- **Never push, merge or open pull requests** unless explicitly asked for that specific change.
- You may create a branch when starting new work, but say so.

## When reviewing pull requests, check for

1. Anything that would break the production build or deploy: build errors, a wrong output folder in `wrangler.jsonc`, or lockfile drift.
2. Secrets or private data committed to the repo: API keys, `.env` files, phone numbers, or anything from the git-ignored `reference/` folder. A `NEXT_PUBLIC_*` Web3Forms key is public by design and is fine.
3. Broken links and missing images or assets.
4. Accessibility basics, and layout problems on phones.

Keep comments short and point to the exact line. Don't nitpick formatting.
