# Changelog

## 2026-12-17

### zraly-ui

- Updated before-and-after comparisons with a neutral gray background, left-aligned labels, and rounded screenshots with a subtle outline and no shadow.
- Reviews the steps a task requires before suggesting visual changes. It looks for unnecessary confirmations and checks whether each control fits the action.
- Reassesses earlier design decisions during follow-up reviews, including the agent’s own suggestions.
- Compares stacked and inline layouts for compact panels, dropdowns, and popovers.

### Documentation

- Refreshed all three README examples and their full-size comparisons to match the new style.
- Expanded the usage guide with examples for screenshot reviews, project-specific feedback, and targeted changes.
- Replaced the thumbnail grid with a collapsible gallery showing full screenshots side by side.
- Added update instructions and this changelog.

## 2026-12-16

### zraly-ui

- Made a full review the default when you provide only a screenshot or interface reference. Proposed changes stay in an isolated preview until you request implementation.
- Numbered independent suggestions so you can choose which ones to implement.
- Added a script that combines each pair of screenshots into one labeled PNG. Comparisons now default to 2× resolution.
- Added guidance on form layout, data entry, placeholders, and aligning controls with the first line of text.
- Added checks for redundant emphasis and layout shifts during loading and interaction.
- Added a separate final review that uses browser measurements to verify the result.

### Documentation

- Added installation instructions, the MIT license, and examples covering domain transfers, hosting checkout, and billing forms.

## 2026-12-15

### zraly-ui

- Introduced UI reviews based on the application’s existing design patterns, real data, and rendered behavior.
- Added before-and-after comparisons grouped by the design problem each change solves.
