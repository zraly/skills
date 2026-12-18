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

## Reconsider the interaction model before styling

**Review with fresh eyes.** During a UI review, temporarily set aside previous design decisions, including your own recommendations and implementations. Reassess the interface from the user's perspective. Preserve explicit requirements, but do not treat earlier implementation choices as constraints.

Describe the user's goal without naming the controls in the screenshot. Identify what state the user needs to see, what they can change, and when each change should take effect. Treat the current layout and workflow as one possible solution. Preserve explicit requirements and stay within the requested scope.

Before adjusting spacing or typography, look for steps, confirmations, or controls that can be removed or combined. Compare the current approach with a simpler alternative when one is plausible. Weigh the number of actions against clarity, discoverability, accessibility, and the cost of mistakes. If a different interaction works better, lead with it in the first proposal and show how it behaves in the relevant states.

## Choose controls by their meaning

Inspect the application's shared components and examples of their use. Search by behavior across the product, including settings and other features that serve a different domain. Use these guidelines to identify candidates.

- For opposite actions such as Enable and Disable, check whether they represent one persistent setting. Prefer a labeled switch when the change is immediate and reversible. Show both states.
- For a binary choice submitted with the rest of a form, consider a checkbox.
- For mutually exclusive choices, compare radio buttons, segmented controls, and selects based on the number of options, label length, and available space.
- Use a button for a one-time command. Consider a menu for less frequent contextual actions and a removable chip for an active filter or selection.

When a shared component fits better than the existing controls, include it in the initial proposal. Check that the component communicates the current state and the effect of activating it. For example, a close icon in a panel can be mistaken for dismissing the panel when it actually disables a feature.

## Minimize unnecessary interaction

- For independent, low-risk, reversible settings, consider saving each valid change automatically. Check how pending saves, rapid changes, and failures are handled. Keep the last confirmed state clear and provide a way to retry.
- Keep an explicit Apply or Save action when several fields must change together or users need to review the result. Preserve confirmation for destructive, costly, or consequential actions.
- Place dependent settings near the control that enables them. Consider keeping their values visible and disabled while the feature is off if this helps users anticipate what will happen when they turn it back on.
- In compact menus, compare short labels beside fields with labels above them. Check long translated values and narrow screens before choosing the layout.

## Make design decisions in order

1. **What does the user need to understand or do in this state?** Identify the primary content, the current state, and the next action if one is needed. Distinguish what users look for while scanning from what they need once they start working with an individual item.
2. **Where does the application already handle the same situation?** Look for the same purpose and interaction, including in other parts of the interface. Carry over the controls, hierarchy, icons, dimensions, and states. Check how the group’s container sets spacing, insets, and alignment for its elements. If the existing example does not fit, identify the specific difference that calls for a departure.
3. **What should change first?** Resolve the workflow and choice of controls first. Then clarify grouping through placement, spacing, and alignment. Adjust size, typography, or contrast when secondary elements draw attention away from the primary one.
4. **How will you tell whether the change works?** Revisit the original problem in the rendered interface. When grouping elements, check whether it is apparent at a glance which content an action belongs to. When changing an interaction, check that the state change is perceptible and the content stays readable.

## Derive scenarios from the actual code

When you have access to both frontend and backend code, derive scenarios from the data the backend supplies and how the frontend renders it before designing or editing. Review visibility conditions, defaults, permissions, and changes at runtime. Identify which states, values, and combinations can actually occur for the affected elements.

Match coverage to the scope of the change. Check the normal state, long and missing values, and empty and populated lists. Where the feature calls for it, also cover waiting, errors, completed or closed states, and differences in permissions. Include combinations where elements affect one another. One representative example can cover states that have the same effect on appearance and behavior.

Use these scenarios both while designing and when checking the rendered interface. Derive standalone previews from the same rules the application uses. If a scenario cannot be rendered or verified, say which one and why.

## Show rendered before-and-after comparisons

When proposing or implementing visible changes to an existing interface, capture the current state before editing. Show the comparisons inline with the recommendations or results without waiting for a separate request. For proposal-only work, render the changes in an isolated preview and leave application source files untouched.

- Treat each independently approvable change as one proposal. Keep dependent edits together. If the user could reasonably accept one change and reject another, separate them.
- For one proposal, give a short explanation and one comparison without numbering. Use brief bullets for related edits. If nothing warrants a change, explain why and skip the comparison.
- For multiple proposals, lead with a short recommendation. Give each proposal a numbered heading, a concise explanation of the problem and benefit, and one inline comparison showing only that proposal against the original. Keep numbers stable in follow-ups. For proposals, close by inviting the user to select all or specific numbers. Implement only the selected changes.
- When multiple proposals affect the overall composition, finish the comparisons with one unnumbered overview of the original and the combined result. Skip redundant overviews.
- Capture browser screenshots of the actual interface with matching data, viewport, pixel density, interaction state, and framing. Include enough context to judge the effect. Use the same crop width and visual anchor, allowing height to change naturally. Never resize one side to fit the other.
- Each static comparison must be **one inline PNG** with both labels inside the image in the user's language. Never split the pair into separate images or add separate Before and After headings in the reply.
- Use [scripts/compare.py](scripts/compare.py) from this skill's directory. Run `uv run --script scripts/compare.py before.png after.png comparison.png --labels "Before" "After"` with translated labels and temporary file paths. Alternatively use `python3` with Pillow 10.1+ installed. Keep generated files outside the project.
- Capture both screenshots at 2× pixel density by default. Keep the viewport in CSS pixels and capture at device resolution (in Playwright, use `deviceScaleFactor: 2` and screenshot `scale: 'device'`). Never upscale lower-resolution screenshots. If the capture density differs from 2×, pass the actual density to `compare.py` (e.g. `--scale 1` for 1×). The script places panels up to 520 CSS pixels wide side by side and stacks wider ones. Use `--layout column` if side-by-side text is hard to read. If labels lack glyphs, pass `--font` with a suitable font file. If the script cannot run, reproduce the same single-image layout in the browser.
- For browser fallback, use a solid #F2F2F2 canvas, left-align each label with its screenshot, and use 8px rounded corners with a subtle 1px outline and no shadow.
- For interactions, show the relevant states. Use an interactive preview or recording when timing or movement matters.
- Inspect each comparison before sharing it. If the application is unavailable, render a standalone preview from the application's components, styles, and scenarios where possible. Label reconstructions clearly. If a comparison cannot be rendered, explain why. Never present generated artwork as a screenshot.

## Follow the application's established patterns

- Before changing a shared pattern, find where it is used, including in standalone templates. Apply the change wherever the meaning and interaction are the same, and verify the reason for each exception.
- If there is no suitable pattern, explain what makes the situation different and propose a solution within the visual system. Introduce a new pattern in an existing application only when explicitly requested, and clarify the scope if it has yet to be approved. In a new project, use the first real screens to establish reusable color roles, a spacing scale, and a type scale.

## Establish hierarchy through spacing, alignment, and typography

- **Align to visible edges.** For each prominent edge, identify the group it belongs to. Align its start and end with the content or the full area, depending on what it defines. Check alignment across adjacent groups as well as within each group. When groups form one visual column, compare their visible left and right edges in the rendered interface. Use a shared alignment line wherever those edges are meant to line up, and check that any offset has a clear purpose. If several groups are meant to share an edge, use a common inset where the layout allows it. After changing an inset, recheck the neighboring groups. When an alignment change affects interactive elements, compare their visible edges with nearby content at rest and in the relevant hover, focus, active, and selected states. Include any background, border, or highlight that appears only in those states.
- **Assess nearby edges together.** When two visible edges are close together, check whether each helps distinguish a different part of the interface. If both emphasize the same boundary, let one element or the spacing alone establish it. Check states where the edges appear, move, or become more prominent.
- Avoid arbitrary differences in alignment and spacing. Watch for small edge offsets and values for padding, margins, or gaps that fall outside the project's scale. Use the same values for equivalent relationships. Each exception should have a concrete reason grounded in the element's role or layout. Inspect the edges and gaps that are actually visible in every affected state, including hover and focus.
- **When two outlines should create an even rim, derive the corner radii from the actual gap between their visible edges.** Where the horizontal and vertical parts of the same rim meet, keep the gap equally wide along both sides and around the curve. For circular corners, the arcs share a center and the difference between their radii equals the gap. Start with one inset and derive the second radius from it. In the rendered UI, account for any border or highlight offset that shifts the visible edge. Judge independent elements and intentional differences in inset by their role.
- Distinguish spacing inside an element, spacing between elements in a group, and spacing between sections. Place a label closer to the value it describes than to a neighboring group.
- Align like information along a shared axis in lists and tables. Align details and expanded content so it is clear which item they belong to.
- **Use indentation to convey structure and hierarchy.** When parts of a continuous flow of content serve different purposes, consider whether indenting some of them would make the content easier to scan and their relationships clearer. Use an existing alignment line or a spacing step from the application's design system.
- Group content, its description, and its actions by what they belong to. If proximity and alignment alone leave that relationship unclear, use an established grouping device such as a divider, background, or border. When text wraps, align adjacent elements with the part of the text they relate to. For elements that introduce the text, use the optical center of the first line as the default alignment point. Center an element across the full block only when it represents the block as a whole. When side-by-side elements differ in height and centering makes an action look detached from its content, align them at the top. Position section-wide actions according to the section's structure and the established pattern.
- Visually group actions users expect to find in the same place. Keep control dimensions consistent within a group. For side-by-side actions, match the height of their interactive areas and let the content determine their width. Make exceptions when the control's role or an established pattern calls for one.
- Judge the width of a block in relation to nearby elements. In a narrow single-column layout, keep common edges unless the content needs a different width. Where more space is available, constrain width when that improves readability or makes the content easier to work with.
- **Empty space should serve a purpose.** Look at the largest empty area in the composition. Would reducing it make grouping, hierarchy, readability, or interaction worse? If so, the space serves a purpose. Otherwise, adjust placement or size. Give the primary content room when a larger scale helps users work with it. If none of the elements benefit, compact the group. Judge the result by how clearly the elements relate and how easy they are to use.
- Give primary content precedence through space, order, and typography. Give supporting text and metadata less visual weight. Use the existing size, weight, and color for each role while keeping the text readable.
- **Avoid redundant emphasis.** Consider the emphasis an element already receives from its position, size, weight, and surrounding context before adding more. Within an already prominent heading or label, keep a consistent font weight unless highlighting a specific part meaningfully improves scanning or comprehension.
- **Place supporting information according to its meaning.** Identify whether it describes a state, input, group, or action and keep it close to that element. For short action-related guidance, prefer placing it beside the button when space allows and below it on narrow screens. Keep critical consequences visible before commitment.
- **Question the necessity of every notice.** Remove obsolete or redundant information, combine related messages, and reserve prominent alerts for content that genuinely requires attention.

## Design forms for scanning and data entry

- **Actively evaluate compact alternatives.** For small contextual panels, dropdowns, and popovers, compare stacked layouts with inline label–control layouts. Consider shorter context-aware labels and reducing unnecessary vertical space while preserving readability and comfortable interaction targets.

- **Size fields for realistic values.** Use a small set of recurring widths from the design system. Give short identifiers, postal codes, and phone numbers less space than names, addresses, and email addresses. Allow for international formats. Keep visible width independent of validation limits.
- **Evaluate label placement.** For long forms with short, familiar labels and enough space, compare labels above the controls with a dedicated label column beside them. Align the starts of labels and controls along consistent axes. Prefer labels above when space is limited, labels are long, or questions require careful reading.
- **Review the rhythm of the entire form.** Check whether repeated rows make fields hard to locate. Use meaningful differences in width, placement, and grouping to help users scan. Keep comfortable control sizes and spacing.
- **Group related fields on one row** when they form a natural unit and each has enough space. Preserve a predictable reading and keyboard order.
- **Keep supporting content with its control.** Align hints, validation messages, and contextual actions with the corresponding input. Align the label with the control itself even when messages wrap or appear dynamically.
- **Adapt to the available container width.** Check the space left by sidebars and adjacent controls. Stack labels or fields before the inputs become cramped.
- **Use placeholders only when they provide useful format guidance.** Prefer realistic examples for values whose expected format may be unclear. Avoid repeating labels, filling empty fields with decorative examples, or using placeholders to communicate essential instructions. Consider locale-specific formats and evaluate the visual noise of the entire empty form.
- **Verify empty and populated forms.** Check typical and long values, translated labels, validation errors, and autofilled data. Evaluate how easily users can enter information, locate a specific field, and review existing values.

## Keep the meaning of icons and colors consistent

- Use the same symbol for the same action in the same context. Follow the project's icon set and match optical size, stroke weight, and alignment. Size the interactive area separately to suit how the control is operated.
- Use an icon alone for an easily recognized action and give it an accessible name. Add a visible label when the action is less familiar or easy to misinterpret. A decorative icon beside text is worthwhile if it helps users orient themselves or recognize a recurring action.
- Before picking a color, identify its role, such as body text, selection, focus, or warning. Use the corresponding semantic token. If the same role needs adjustment in several places, start at its shared source and check the effect on other uses.
- Make important states distinguishable independently of color. Verify contrast against the actual background in all supported themes.

## Preserve context and layout stability

- Preserve the order of work as the screen narrows. Decide what users need to keep at hand and what they can open as needed.
- **Prevent avoidable shifts.** Reserve space for images and incoming content when their dimensions are predictable. Account for font changes, loading indicators, and scrollbars that can change the available width and cause text to wrap.
- **Render the initial state directly.** Use what is already known about the content and the user's choices. Avoid briefly showing a default state or animating a correction as the interface initializes.
- **Preserve the user's place.** When content changes, consider what the user is reading or interacting with. Keep it in view and, where possible, in the same position. Preserve selection and focus.
- Give timely feedback and describe the state the application can confirm. Show an immediate change ahead of confirmation when it can be safely reversed.
- Use the application's established hover, focus, and pressed states. Check that it is clear which element is responding and that its content remains readable and recognizable.

## Write status messages people can understand

- Write messages about what happened or the current state so that a person unfamiliar with the system can understand them where they appear. Based on what the person just did or is looking at, identify the question they expect the message to answer. Answer it directly and include only what they need to understand the situation and any next step.

## Use motion where it helps

- For every UI change, consider the affected state and layout changes. Use a transition if it provides clear feedback, makes a state change perceptible, or helps users follow where content came from, where it went, or why nearby elements moved. Common cases include expanding, collapsing, and replacing content. For frequent actions, consider whether an instant change or very brief feedback conveys the same information.
- For the same kind of interaction, use the project's shared component or its established transition and timing. If there is no suitable transition or several fit, explain the options and clarify the choice before implementing. Design a new transition within the shared motion system, and reuse its parameters and behavior wherever the interaction recurs. Respect reduced-motion preferences.
- **Coordinate changes in occupied space.** When a section expands or contracts, include the spacing, labels, and controls that affect its size in the same transition. Time the appearance and disappearance of content so it stays readable as the available space changes.
- When users reverse or repeat an action mid-transition, continue from the current visual state toward the latest requested state.

## Verify decisions in the rendered interface

- Check that alignment, spacing, and grouping hold as the size of the element, its container, or its content varies.
- Depending on the scope, check typical, long, missing, and empty content. At narrow and wide screen widths, check common edges, alignment, and whether actions clearly belong to their content. When changing an interaction, also verify hover, focus, keyboard and touch operation, and, where relevant, progress, errors, and rapid repetition. Include elements introduced by shared styles. If verification was limited to a test page, say so.
- Check the first render with delayed resources or an empty cache where relevant. Try viewport sizes where a small change makes text wrap or a scrollbar appear.
- Check changed transitions in both directions, on rapid toggling, and with reduced motion enabled. Watch the surrounding interface from the first frame to the last. If anything jumps, slow down the transition or compare positions across frames to identify the cause.
- When two solutions seem equally suitable, choose the one that preserves more useful context and requires less explanation during use.

## Run a separate final review

After preparing a proposal or implementing changes, take a fresh look at the whole affected interface in context. Start from the user's task and the rendered result. Check each requested change individually, then inspect the combined result for interactions and regressions beyond the original findings.

Ask yourself whether you would choose these controls and this workflow if you were designing the interface from scratch with the same requirements and design system. If you would choose differently, revisit the proposal before presenting it.

Review each category independently. Track which checks passed, which need attention, which could not be verified, and which do not apply.

- Suitability of controls, number of steps, and timing of changes
- Visual hierarchy and emphasis
- Horizontal and vertical alignment, checked separately
- Spacing and grouping
- Typography and readability
- Consistency with existing components and patterns
- Interaction states and accessibility
- Responsive layout and content variations
- Motion and layout stability

When geometry matters and the rendered interface is available, supplement visual inspection with browser measurements. Compare the relevant visible elements using bounding rectangles and computed styles across representative states. Equal container dimensions can hide differences in the position of text, icons, or controls. Check the result visually for optical alignment.

Resolve findings within the requested scope and recheck affected categories after corrections. For reviews, keep changes in the preview. Report remaining issues and verification limits briefly. Skip the full checklist in the response unless requested.
