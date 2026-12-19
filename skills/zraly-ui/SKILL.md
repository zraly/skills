---
name: zraly-ui
description: Design, review, and improve user interfaces. When given a screenshot or interface without further instructions, proactively suggest improvements and show rendered before-and-after comparisons. Use when deciding on hierarchy, layout, spacing, icons, colors, components, or interaction behavior.
---

# Interface Design and Review

## Default behavior

When invoked with a screenshot, page URL, UI component, template, or other interface reference without further instructions, review the entire interface shown or referenced and propose improvements.

- Look for meaningful improvements across all relevant aspects covered by this skill. Do not stop at the first issue or focus only on the most obvious problem.
- Proceed without asking whether the user wants a review, suggestions, or before-and-after comparisons.
- Render proposed changes in an isolated preview. Show before-and-after comparisons inline and briefly explain each change and its benefit.
- Leave application source files untouched until the user requests implementation.
- Ask for clarification only when missing information materially affects a design decision and cannot be inferred from the available context.
- Do not invent problems or make unnecessary changes just to produce a comparison.

When the user gives a specific request, follow its scope.

## Required workflow for UI proposals, reviews and implementation

Keep a working record outside the project. Open [the checklist](references/review-checklist.md) before design and follow it through completion. For a question about an existing decision, answer it directly.

1. Read [design rules](references/design.md) before proposing changes. Identify the user's task, the closest existing patterns and the affected components. Record the state and viewport matrix, including combinations that stress the layout.
2. Follow [capture and comparison rules](references/comparisons.md) before editing and when presenting results. Capture the original first. Keep proposal-only edits isolated.
3. Render the result. Run [the browser audit](references/audit.md) on the original and candidate for each materially different layout or state. Inspect the screenshots independently of the warnings. Record the evidence for every checklist row.
4. Request an independent review from a fresh subagent with no inherited conversation where delegation is permitted. Follow the reviewer brief in the checklist. Wait for its findings. A reviewer must not delegate another review.
5. Resolve confirmed in-scope issues and repeat affected measurements, captures and checks. Get the reviewer to recheck relevant corrections. Apply the checklist completion rules before presenting the result.

If any mechanism is unavailable, complete the remaining checks, record the gap as UNVERIFIED and explain the specific limitation. Respect the user's scope, permissions and tool restrictions. Never treat missing evidence as a pass.

## Make design decisions in order

1. **What does the user need to understand or do in this state?** Identify the primary content, the current state, and the next action if one is needed. Distinguish what users look for while scanning from what they need once they start working with an individual item.
2. **Where does the application already handle the same situation?** Look for the same purpose and interaction, including in other parts of the interface. Carry over the controls, hierarchy, icons, dimensions, and states. Check how the group’s container sets spacing, insets, and alignment for its elements. If the existing example does not fit, identify the specific difference that calls for a departure.
3. **What should change first?** Resolve the workflow and choice of controls first. Then clarify grouping through placement, spacing, and alignment. Adjust size, typography, or contrast when secondary elements draw attention away from the primary one.
4. **How will you tell whether the change works?** Revisit the original problem in the rendered interface. When grouping elements, check whether it is apparent at a glance which content an action belongs to. When changing an interaction, check that the state change is perceptible and the content stays readable.

## Derive scenarios from the actual code

When you have access to both frontend and backend code, derive scenarios from the data the backend supplies and how the frontend renders it before designing or editing. Review visibility conditions, defaults, permissions, and changes at runtime. Identify which states, values, and combinations can actually occur for the affected elements.

Match coverage to the scope of the change. Check the normal state, long and missing values, and empty and populated lists. Where the feature calls for it, also cover waiting, errors, completed or closed states, and differences in permissions. Include combinations where elements affect one another. One representative example can cover states that have the same effect on appearance and behavior.

Use these scenarios both while designing and when checking the rendered interface. Derive standalone previews from the same rules the application uses. If a scenario cannot be rendered or verified, say which one and why.
