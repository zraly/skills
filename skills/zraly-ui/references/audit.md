# Browser audit

Use the smallest unique CSS scope covering the change and its neighbors. Run from the skill directory. Only open authorized pages. Prefer a local fixture for sensitive or stateful tasks. Do not copy credentials or session data. Use the existing permitted browser session for authenticated or transient states when its tools allow evaluation.

```sh
uv run --script scripts/audit-ui.py /path/to/preview.html --scope 'main' --width 390 --width 1440
```

With Python 3.10+ and Playwright installed, use `python3 scripts/audit-ui.py`. Use `--executable PATH` for an installed Chromium, `--height 900` for viewport height and `--ready SELECTOR` for delayed content. Each width loads a fresh page. For an existing Playwright page, load the same probe after each state change:

```js
const probe = fs.readFileSync(path.join(skillDir, 'scripts/audit-ui.js'), 'utf8');
const report = await page.evaluate('(' + probe + ')(' + JSON.stringify('main') + ')');
```

Collect one JSON report per state and viewport outside the project. Verify that the expected UI actually loaded. A failed request, redirect, missing scope, empty result or wrong state requires investigation. A zero exit code means the probe ran. It says nothing about design quality.

- Paths are relative to the selected root. Padding and content insets are in CSS pixels, ordered top, right, bottom, left. Insets use direct text and in-flow child boxes. Inspect nested wrappers, optical edges, absolute controls, pseudo-elements, icons and focus rings manually.
- Treat edge contact below 2 px, uneven padding, sibling differences and alignment offsets as leads. Compare with real peer components and design tokens. Sibling grouping uses the first class and parent as heuristics. Check vertical alignment and ungrouped peers visually.
- Inspect overflow, overlapping control rectangles and targets below 24 CSS px. Verify actual clipping, scroll behavior, spacing exceptions and keyboard access. Inspect noninteractive collisions visually.
- Contrast estimates cover direct text on solid opaque RGB backgrounds. Check unknown samples, gradients, images, overlays, icons and focus indicators manually. These checks do not certify accessibility.
- Inspect hidden states after revealing them. Audit frames and shadow roots separately using supported tools. Screenshot-only reviews cannot establish DOM measurements. Mark those gaps UNVERIFIED, label any reconstruction and continue the visual review.
