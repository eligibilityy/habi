---
name: habi-documentation
description: Writes, reviews, and improves component documentation for Habi, a design system for Philippine government digital services. Use when creating component pages, editing existing documentation, reviewing design or developer guidance, documenting React component APIs, or checking consistency across Habi.
---

# Documenting Habi components

Habi's docs help designers, developers, and service teams build government services people can understand and use. A page should be short enough to read in two minutes and specific enough to build from without guessing.

## How Habi writes

These rules come from the government design systems Habi learns from (GOV.UK, USWDS, GC Design System, MYDS) and from Carbon, whose pages are short but complete. [Writing style](references/writing-style.md) explains each one with examples.

1. **Lead with the rule, then give the reason.** "Use one primary button per screen, so people can see what to do next."
2. **One idea per bullet.** A bold rule and at most one sentence after it. Split anything longer, or move the detail to where it belongs.
3. **Say it once.** Every fact has one home on the page (see [what goes where](references/component-documentation.md#what-goes-where)). Elsewhere, refer to it in a few words; don't explain it again.
4. **Numbers, not adjectives.** "One to three words", "up to 640px", "48px tall", not "short", "narrow", "large". Only for Habi itself: don't set numbers for the service, like a file size limit.
5. **Show real words.** Quote real labels and messages, and contrast them: "Pay ₱145.00", not "Submit".
6. **Name the alternative.** When a component is wrong for a job, say which one is right and link to it.
7. **Compare in tables.** Three or more kinds, sizes, or states go in a "Kind | Use it for" table, not a sentence listing them.
8. **Scope every claim.** Say what Habi does and which standard it meets ("48px tall, above WCAG 2.2's 24 × 24px minimum"), never "fully accessible".
9. **Cut filler.** No "very", "simply", "easily", "please", "note that", "important", or exclamation marks.

## Reference files

- [Writing style](references/writing-style.md): the rules above with examples, length limits, and terminology.
- [Component documentation](references/component-documentation.md): page structure, what goes in each section, and how to write it.
- [Developer documentation](references/developer-documentation.md): installation, props, composition, and code examples.
- [Quality checklist](references/quality-checklist.md): the checker script and the review a script can't do.

Read the first two before writing a page. Always finish with the quality checklist.

## Workflow

1. **Inspect.** Read two or three existing pages, the component's source, its `.variants.ts` file in `packages/core/src/variants/`, its demos in `registry/habi/examples/`, and its Figma notes. Treat the source as the truth: never invent props, defaults, or accessibility behavior.
2. **Decide what people need to know.** Who is it for, when is something else better, which options exist, what wording works, what developers must do themselves. Leave out anything a reader wouldn't miss.
3. **Write** in Habi's page structure. When editing, keep what already works and change only what breaks a rule.
4. **Check.** Run `node skills/habi-documentation/scripts/check-page.mjs <page>` and fix or justify each finding. Then do the manual review in the [quality checklist](references/quality-checklist.md).
5. **Verify.** Check every technical statement against the implementation, and run `pnpm precommit` before committing. Don't say something was tested unless it was.

## Research

Look at comparable components when documenting something new or when a recommendation is uncertain. Don't browse for routine edits.

- Guidance and content: [GOV.UK](https://design-system.service.gov.uk/), [USWDS](https://designsystem.digital.gov/), [GC Design System](https://design-system.canada.ca/), [MYDS](https://design.digital.gov.my/en/docs), [Carbon](https://carbondesignsystem.com/).
- Implementation: [Base UI](https://base-ui.com/react) for behavior and accessibility, [shadcn/ui](https://ui.shadcn.com/docs) for code examples.

Never copy another system's text, or assume its behavior matches Habi.

## Decision rules

- The implementation beats assumptions and other design systems.
- Accessibility beats visual convenience.
- People's needs beat implementation preferences.
- Habi's existing conventions beat generic templates.
- Missing information is flagged, never made up.

When reviewing, group issues as **wrong** (technical or accessibility errors), **missing** (guidance people need), or **wordy** (breaks a writing rule). Summarize what you changed and what still needs checking.
