# Skills by Zraly

A collection of agent skills for software development and design.

I’ve been designing user interfaces for many years. I keep refining `zraly-ui` as I use it in my own projects, drawing on both my personal taste and established design practices. I hope it saves you hours of work. I’d love to hear [what worked for you and what I could improve](https://github.com/zraly/skills/issues).

## Install

```sh
npx skills@latest add zraly/skills
```

## Update

See the [changelog](CHANGELOG.md) for what’s new. To check for updates without changing your installed skills, run `npx skills@latest check`.

To update just `zraly-ui`, run

```sh
npx skills@latest update zraly-ui
```

## [zraly-ui](skills/zraly-ui/SKILL.md)

Improve an interface while keeping the look and feel of your application.

### What it does

- Improve visual hierarchy, spacing, alignment, and typography.
- Refine colors, icons, components, and interaction patterns.
- Simplify interface copy and remove redundant visual emphasis.
- Preserve context through layout changes and meaningful motion.
- Follow the application's existing design system and conventions.
- Derive real-world scenarios and edge cases from application code.
- Verify results in the browser across screen sizes and interaction states.
- Show rendered before-and-after comparisons to support design decisions.
- Number independent suggestions so you can choose exactly what to implement.

### Examples

<details open>
<summary><strong>Domain transfer</strong> — Make the recommended option easier to spot</summary>
<p><img src="examples/zraly-ui/domain-transfer-dialog.png" alt="Simpler choices with a separate recommendation badge"></p>
<p><a href="examples/zraly-ui/domain-transfer-dialog.png">View full comparison</a></p>
</details>

<details>
<summary><strong>Hosting checkout</strong> — Show shorter billing periods first</summary>
<p><img src="examples/zraly-ui/hosting-checkout-thumb.png" alt="Full hosting checkout before and after simplifying the billing options and order summary"></p>
<p><a href="examples/zraly-ui/hosting-checkout.png">View full comparison</a></p>
</details>

<details>
<summary><strong>Billing form</strong> — Align labels beside the fields</summary>
<p><img src="examples/zraly-ui/billing-form-thumb.png" alt="Full billing and contact form with labels above the fields and then beside them"></p>
<p><a href="examples/zraly-ui/billing-form.png">View full comparison</a></p>
</details>

### Try it

**Start with a screenshot.** In Codex, attach a screenshot of your UI and type just `$zraly-ui`. The agent reviews the whole screen. When it finds a useful improvement and can render a preview, it shows you the original and the proposed design in one image. Your source files stay untouched until you ask for implementation.

**Try it inside your project.** With access to the code, the agent can account for behavior a screenshot can’t show. For example, in the domain transfer dialog above, one option disappears when the customer orders domain parking.

**Focus on one change.** Add a short instruction to narrow the review.

> $zraly-ui Make the recommended option easier to spot. Keep the wording as it is.

If you like only some of the suggestions, reply with their numbers.

> Implement 1 and 3.

## License

[MIT](LICENSE)
