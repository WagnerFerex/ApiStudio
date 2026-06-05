# AGENTS.md

## Project
ApiStudio — a lightweight Electron desktop API client (Postman-style). MVP, single window, no backend.

## Run
```
npm install
npm start        # runs `electron .` (uses package.json `main` → src/main/index.js)
```
There is **no build, test, lint, typecheck, or formatter**. Don't add them speculatively. Verification is manual: launch the app, exercise Send / Save in the UI.

## Architecture
Flat Electron app, no bundler, no `node_modules`-side framework. Source under `src/`, one folder per process:

```
src/
├── main/index.js           Electron main process: creates the BrowserWindow (1200x800),
│                           loads src/renderer/index.html, wires the preload from
│                           src/preload/index.js.
├── preload/index.js        Stub: exposes `window.api = {}`. No IPC wired up yet.
└── renderer/
    ├── index.html          Markup + 4 <link rel="stylesheet"> (no inline <style>).
    ├── index.js            Entry. Imports each ui/* module and calls its init()
                            on DOMContentLoaded. Renderer is loaded as a native
                            ES module (`<script type="module" src="./index.js">`).
    ├── styles/
    │   ├── tokens.css      :root with every CSS variable (colors, sizes, fonts).
    │   │                   Single source of truth for the dark "Protocol" palette
    │   │                   from DESIGN.md. Don't hardcode colors elsewhere.
    │   ├── base.css        Reset, html/body, scrollbar.
    │   ├── layout.css      Sidebar, topbar, main, url-bar, request/response grid.
    │   └── components.css  Method tags, tabs, inputs, code blocks, status values.
    ├── core/               Pure logic / I/O, no DOM. Imported by ui/*.
    │   ├── storage.js      localStorage wrapper (key: `savedApiRequests`).
    │   ├── http.js         `sendRequest({method,url,body})` → wraps fetch,
    │   │                   returns {status, headers, bodyText, elapsedMs, sizeBytes}.
    │   ├── format.js       escapeHTML, formatDuration, formatSize,
    │   │                   statusColorClass, withLineNumbers, highlightJSON.
    │   ├── curl.js         `toCurl({method,url,body})` → multi-line cURL string
    │   │                   with shell-escaped single quotes.
    │   └── tabs.js         setupTabs(tabsSel, panesSel, dataKey),
    │                       activatePane(...).
    └── ui/                 DOM-binding modules. Each exports an init*() called
                            from index.js.
        ├── sidebar.js          Saved requests list, save/load handlers.
        ├── url-bar.js          Method <select> color coding (GET/POST/PUT/DELETE).
        ├── request-config.js   Request tabs wiring.
        └── response.js         Send handler, response rendering, copy-to-clipboard.
```

Key invariants when editing:
- `main.js`, `preload.js`, `index.html`, `renderer.js` no longer exist at the repo root. Everything is under `src/`.
- `package.json` `"main"` points to `src/main/index.js`. Don't move it back to the root.
- `nodeIntegration: true` and `contextIsolation: false` are intentional (marked "for simplicity during MVP" in `src/main/index.js`). Tightening them requires also moving logic out of the renderer.
- Module type is `commonjs` for `src/main/*.js` and `src/preload/*.js` (use `require()`). The renderer uses **native ES modules** (`import` / `export`); no transpilation, paths must include the `.js` extension in every import.
- All 9 DOM IDs the renderer depends on are still defined in `src/renderer/index.html`: `method`, `url-input`, `request-body`, `send-btn`, `save-request-btn`, `saved-requests-list`, `status-code`, `headers-display`, `response-body`. New ones from the design refactor: `response-time`, `response-size`, `headers-count`, `copy-response`, `options-menu`.
- **Saved requests have an optional `name` field.** When set, the sidebar shows the name; otherwise it shows the URL. The name is only used for display in the sidebar — loading a request still uses `method`/`url`/`body`.

## Conventions
- **UI language is Portuguese (PT-BR).** Match existing strings: `Enviar`, `ENVIAR`, `Salvar requisição atual`, `Nenhuma requisição salva`, `Aguardando requisição...`, `Requisição "...", salva com sucesso!`, `O Body deve ser um JSON válido.`, etc. Alerts and console messages are also PT-BR. Section/tab labels use PT-BR where natural (`CORPO`, `CABEÇALHOS`, `PARÂMETROS`, `AUTENTICAÇÃO`, `TESTES`); keep technical terms in English (`SCRIPTS`, `COOKIES`, `JSON`, `HTTP`).
- **No new runtime deps.** Only `electron` (devDep) is installed. Add a dep only if it's clearly required. No bundler, no framework, no UI library — vanilla DOM + native ES modules by design.
- **Persistence is `localStorage`** via `src/renderer/core/storage.js`. Key: `savedApiRequests`. Shape: `[{ method, url, body, timestamp }]`. `body` is parsed JSON or the raw string if not valid JSON. New persistence code goes through `storage.js`, not direct `localStorage` access.
- **POST/PUT body must be valid JSON** — `src/renderer/ui/response.js` rejects invalid bodies before sending. Saving is lenient (falls back to raw string).
- **CSS tokens come from `tokens.css`.** New colors, spacing, radii, or font sizes should be added as CSS variables there first, then referenced via `var(--name)`. Don't hardcode hex values in layout/components CSS.
- **HTTP and formatting live in `core/`.** UI modules should not reimplement `fetch` wrappers, JSON highlighting, or duration/size formatting — import from `core/`.

## Design system
`DESIGN.md` is the source of truth for the target visual design (dark "Protocol" palette, Inter + JetBrains Mono, 4px grid, 260px sidebar, 48px header). It is the input for the Stitch MCP design system (see `opencode.json`). The current `src/renderer/index.html` and `src/renderer/styles/*` already implement the design system. When editing styles, treat `DESIGN.md` as authoritative.

## Git state
Only `.gitignore` and `LICENSE` (MIT, Wagner Vasconcelos, 2026) are committed. Everything under `src/`, plus `AGENTS.md`, `DESIGN.md`, `opencode.json`, `package.json`, `package-lock.json` are untracked on `main`. Default branch is `main`; there is no branch, PR, or release convention yet — ask before assuming.
