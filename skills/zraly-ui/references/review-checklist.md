# Review checklist

## Verify decisions in the rendered interface

- Check that alignment, spacing, and grouping hold as the size of the element, its container, or its content varies.
- Depending on the scope, check typical, long, missing, and empty content. At narrow and wide screen widths, check common edges, alignment, and whether actions clearly belong to their content. When changing an interaction, also verify hover, focus, keyboard and touch operation, and, where relevant, progress, errors, and rapid repetition. Include elements introduced by shared styles. If verification was limited to a test page, say so.
- Check the first render with delayed resources or an empty cache where relevant. Try viewport sizes where a small change makes text wrap or a scrollbar appear.
- Check changed transitions in both directions, on rapid toggling, and with reduced motion enabled. Watch the surrounding interface from the first frame to the last. If anything jumps, slow down the transition or compare positions across frames to identify the cause.
- When two solutions seem equally suitable, choose the one that preserves more useful context and requires less explanation during use.

## Run a separate final review

After preparing a proposal or implementing changes, take a fresh look at the whole affected interface in context. Start from the user's task and the rendered result. Check each requested change individually, then inspect the combined result for interactions and regressions beyond the original findings.

Ask yourself whether you would choose these controls and this workflow if you were designing the interface from scratch with the same requirements and design system. If you would choose differently, revisit the proposal before presenting it.

## Working record

List the requested outcomes and each affected component first. For each, list applicable states, viewports, content variants and the closest reference. Include adjacent components and repeated instances. Group cases only when they have equivalent rendering and behavior.

For every row record `category | component and case | status | evidence or reason | action and recheck`. Split rows for differing outcomes. Use PASS for observed success with evidence, FAIL for a confirmed issue, N/A for a specific reason it cannot apply, UNVERIFIED for missing evidence. Give each audit warning and reviewer finding a disposition, including the reason for dismissing a false positive.

| Category | Inspect separately |
| --- | --- |
| Task and controls | Required outcome, steps, timing, defaults, reversibility, costly mistakes |
| Hierarchy | First reading, emphasis, grouping, distracting or redundant elements |
| Alignment | Horizontal edges, vertical centers and baselines, repeated rows, wrapped lines, icons and actions |
| Spacing | All four visible insets of each bounded surface, gaps between siblings, neighboring boundaries, density and whitespace across states |
| Typography and copy | Scale, weight, legibility, real content, truncation, language, errors and next steps |
| Color and contrast | Foreground and actual background, non-color cues, themes and focus visibility |
| Component consistency | Compare shared controls, surrounding container, dimensions and behavior with the reference |
| Interaction and accessibility | Discoverability, names, semantics, keyboard, touch, focus order, hover, pressed, disabled and recovery |
| Responsiveness | Narrow and wide layouts, wrapping thresholds, zoom, clipping, overlap and intended scrolling |
| States and data | Default, empty, long, missing, repeated, mixed, permissions, pending, success, failure and retry as applicable |
| Motion and stability | Initial render, delayed assets, state transitions in both directions, interruption, reduced motion and focus retention |

When geometry matters and the rendered interface is available, supplement visual inspection with browser measurements. Compare the relevant visible elements using bounding rectangles and computed styles across representative states. Equal container dimensions can hide differences in the position of text, icons, or controls. Check the result visually for optical alignment.

## Independent review

Give a fresh reviewer only the original request and constraints, relevant skill files, labeled before and candidate captures, raw audit results and any necessary read-only context. Exclude the author's rationale, checklist verdicts and suspected defects. Share only permitted artifacts. Use this brief:

> Act as an independent visual reviewer. Do not edit files or delegate. Inspect the captures first, then compare with the raw measurements. Use the checklist to evaluate the requested outcome, affected components and neighboring UI. Report concrete issues with location, evidence, impact and priority, plus coverage gaps. Distinguish existing defects from regressions. Do not assume a clean audit proves correctness.

If a fresh reviewer is unavailable, perform a separate visual pass and explicitly mark independent review UNVERIFIED.

## Completion

Resolve findings within the requested scope and recheck affected categories after corrections. For reviews, keep changes in the preview. Report remaining issues and verification limits briefly. Skip the full checklist in the response unless requested.

Check that every requested outcome and matrix case has evidence or a reason for missing coverage. Do not claim completion with outstanding in-scope failures or missing rows. For blocked work, report what remains and why. Report unrelated findings separately without expanding the change. Keep screenshots and reports outside the project and avoid exposing private data.
