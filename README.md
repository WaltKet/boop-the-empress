# Boop the Empress

A 3D face-stretching toy for the browser, with a timed mode.
Published at https://empresskumagames.itch.io/boop-the-empress

## Play

Open `web/index.html` in a browser. It is the finished game in one file.

## Source

| File | What it does |
|---|---|
| `boop.blood`, `kit.blood` | Rules and physics, in the Blood language |
| `boop_tests.blood` | Tests for the rules |
| `main.js`, `shell.html` | 3D drawing, sound, input, menus and page |
| `kuma-intro.js` | Empress Kuma intro |

## Build

Needs Node.js and the Blood compiler (`blood`) with its WebAssembly target.
`build.mjs` uses the npm packages `esbuild`, `three` and
`@fontsource/lilita-one`, and reads the font from `node_modules` one folder
above this one. The exact package versions were not recorded.

```
npm install --prefix .. esbuild three @fontsource/lilita-one
node build.mjs
```

## Credits

Created by Walter Kettenhofen Leon, Empress Kuma Studio (December 2026).
Concept, design, direction and play-testing by Walter. Most of the code was
written with Claude.
