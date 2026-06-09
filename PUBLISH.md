# npm publish checklist — `base-intel-search-mcp`

The package name `base-intel-search-mcp` is **available** on npm. Once published,
anyone can install it with `npx -y base-intel-search-mcp` — which is what every
directory listing points to.

## One-time setup
1. Create an npm account (if you don't have one): https://www.npmjs.com/signup
2. Log in from the terminal:
   ```bash
   npm login
   ```

## Publish
```bash
cd "search-mcp"

# 1. sanity check what will be published (should be index.js, README.md, package.json)
npm pack --dry-run

# 2. make sure it still boots
node smoke-test.mjs        # expect: ✅ tool registered: web_search

# 3. publish (public scope)
npm publish --access public
```

## Verify it works for the world
```bash
# in a clean shell — this is exactly what users will run
EVM_PRIVATE_KEY=0xTEST npx -y base-intel-search-mcp
# expect: "[base-intel-search-mcp] ready · pays from 0x… · …/search · eip155:8453"
# (Ctrl-C to exit)
```

## Releasing updates later
```bash
npm version patch      # bumps 1.0.0 -> 1.0.1, makes a git tag
npm publish
```

## Notes
- `bin` is set, so `npx base-intel-search-mcp` resolves to `index.js` automatically.
- `files` is restricted to `index.js` + `README.md`, so `node_modules` and tests
  are never published.
- If you'd rather scope it (e.g. `@yourname/base-intel-search-mcp`), change `name`
  in `package.json` and update the directory listings to match.
