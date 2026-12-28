# Vietnamese number & text kit — monorepo (npm workspaces)

[![github](https://img.shields.io/badge/github-source-181717?logo=github)](https://github.com/caovanthanh203/vietnamese-number-to-words)
[![license](https://img.shields.io/badge/license-MIT-blue.svg)](./LICENSE)
[![node](https://img.shields.io/badge/node-%3E%3D14-3c873a?logo=node.js&logoColor=white)](https://nodejs.org)
[![npm packages](https://img.shields.io/badge/npm-5%20packages-cb3837?logo=npm)](https://www.npmjs.com/~caovanthanh203)

**Repo:** <https://github.com/caovanthanh203/vietnamese-number-to-words> ·
**Landing page:** <https://caovanthanh203.github.io/vietnamese-number-to-words/> ·
**npm:** 5 packages under <https://www.npmjs.com/~caovanthanh203> ·
**Issues:** <https://github.com/caovanthanh203/vietnamese-number-to-words/issues>

A family of JS/TS packages for Vietnamese number and date text. Each package is an
**independent node** on npm: install one, or combine several. All of them are
**zero-dependency, ESM + CJS + TypeScript, MIT**.

| Node (npm package) | What it does | Install |
| --- | --- | --- |
| [`vietnamese-number-to-words`](packages/vietnamese-number-to-words) | number → words (base engine, 21 digits, `docso` CLI) | `npm i vietnamese-number-to-words` |
| [`so-thanh-chu`](packages/so-thanh-chu) | Vietnamese alias API `docSo()` / `docTien()` + `sothanhchu` CLI | `npm i so-thanh-chu` |
| [`vnd-in-words`](packages/vnd-in-words) | amounts for invoices/contracts: UPPER CASE, "đồng chẵn", cents, negatives, `formatVnd()` | `npm i vnd-in-words` |
| [`vietnamese-words-to-number`](packages/vietnamese-words-to-number) | words → number (reverse parser, tolerates accent-free text) | `npm i vietnamese-words-to-number` |
| [`vietnamese-date-words`](packages/vietnamese-date-words) | dates in words + weekday names | `npm i vietnamese-date-words` |

```js
// The whole family in one example
import { dateToWords } from 'vietnamese-date-words';
import { vndInWordsUpper } from 'vnd-in-words';

dateToWords('2025-03-15');  // Ngày mười lăm tháng ba năm hai nghìn không trăm hai mươi lăm
vndInWordsUpper(2500000);   // HAI TRIỆU NĂM TRĂM NGHÌN ĐỒNG CHẴN
```

## Layout

```
packages/
  vietnamese-number-to-words/   # base node: number → words (no dependencies)
  so-thanh-chu/                 # depends on the base node: Vietnamese alias + CLI
  vnd-in-words/                 # standalone (self-contained engine): invoices/contracts
  vietnamese-words-to-number/   # standalone: words → number
  vietnamese-date-words/        # depends on the base node: dates in words
scripts/
  publish.sh        # publish every package with a new version (dependency order)
  pack-all.mjs      # npm pack everything to review size/files before publishing
  seo-audit.mjs     # score npm SEO per package + (--npm) npm search rank & downloads
docs/               # static landing page (Google SEO) + sitemap/robots
```

## Commands

```bash
npm install            # link the workspaces (node_modules/<package> -> packages/<package>)
npm test               # run every package's tests (node --test)
npm run seo            # internal SEO score
node scripts/seo-audit.mjs --npm   # plus real npm search rank + downloads
npm run pack:all       # dry pack into dist/
npm run publish:dry    # dry-run publish (nothing is sent to npm)
npm run publish:all    # real publish (needs the token in /data/secrets/npm/token.txt)
```

## Adding a new node (growing the ecosystem)

1. `mkdir -p packages/<package-name>/{src,test}` and create a `package.json` following the
   existing packages: `type: module`, `main: ./src/core.cjs`, `module: ./src/index.mjs`,
   `types: ./index.d.ts`, `exports` with `import` + `require` + `types`, `files`,
   `sideEffects: false`, `publishConfig.access = public`.
2. Write the engine in `src/core.cjs` (plain CJS, no dependencies), an ESM re-export wrapper in
   `src/index.mjs`, `index.d.ts`, and `test/*.test.mjs` using `node:test`.
3. Add a README following the SEO template: H1 = package name, badges, one keyword-rich
   sentence, install, code samples, API table, FAQ (the questions people actually search for),
   and an "Ecosystem" table cross-linking the other nodes.
4. Add the package to the `ORDER` array in `scripts/publish.sh` (dependency order) and to
   `TARGET_QUERIES` in `scripts/seo-audit.mjs`.
5. `npm test` → `npm run seo` → `npm run pack:all` → `npm run publish:all`.

## SEO: how to make the packages rank on npm

Done in 1.1.0 (measured by `scripts/seo-audit.mjs`), plus what is left to do:

**Already optimised**
- `description` opens with the exact query: *convert number to Vietnamese words / number to
  words / amount in words* (npm search ranks mostly on **name + description**; keywords only help).
- `keywords` cover accented, accent-free, spaced, hyphenated, English and Vietnamese forms
  (`so thanh chu`, `so-thanh-chu`, `doc so thanh chu`, `amount in words`, `vnd`, `hoa-don`, …).
- README: badges (version/downloads/license/node/types), API + options tables, a **comparison
  table** against other packages (`read-vietnamese-number`, `to-words`), FAQ, the list of
  Vietnamese reading rules, and cross-links across the whole ecosystem.
- Package metadata: `types`, `exports` (import+require+types), `sideEffects: false`, `files`,
  `engines`, `author` (object), `homepage`, `license`, full tests, CHANGELOG.
- **Node strategy**: one package per big query (`so-thanh-chu`, `vnd-in-words`,
  `vietnamese-words-to-number`, `vietnamese-date-words`) → more surface area in npm search, and
  the nodes cross-link each other (relevance signal + cross traffic).

**Left to do for faster growth (needs the maintainer)**
- ~~Create the **GitHub repo** and fill in `repository`/`bugs`/`homepage` for every package~~ ✅ done
  (repo <https://github.com/caovanthanh203/vietnamese-number-to-words>, every package points there).
- **Turn on GitHub Pages for `docs/`** (Settings → Pages → Branch `main` / folder `/docs`) → the
  landing page goes live at <https://caovanthanh203.github.io/vietnamese-number-to-words/>, then
  submit `docs/sitemap.xml` to Google Search Console.
- Write one tutorial post ("reading money amounts out loud in JS") pointing at the package, and
  answer questions on Stack Overflow / Dev.to / JS communities with a link.
- Ship releases regularly (npm search rewards "maintenance"): small bug fixes + CHANGELOG.
- **Downloads** are the biggest ranking factor npm will not let you buy: the effective levers
  are `npx docso` / `npx sothanhchu` in articles, and cross-links between the nodes
  (`so-thanh-chu` pulls in `vietnamese-number-to-words` and vice versa).

## License

MIT © caovanthanh203
