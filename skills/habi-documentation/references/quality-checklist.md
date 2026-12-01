# Quality checklist

Use this before finishing any new or edited page.

## 1. Run the checker

```sh
node skills/habi-documentation/scripts/check-page.mjs content/docs/components/<name>.mdx
```

With no file, it checks every component page. Add `--summary` for one line per page.

It flags long descriptions, sentences, bullets, and example intros; sections over their word limit; filler words; terminology; and missing or out-of-order sections. Fix each finding, or leave it when breaking the rule is clearer, like a keyboard bullet listing every key.

## 2. Read it as each audience

**Someone choosing a component.** From When to use alone, can they tell whether this is the right one, and which one to use if not?

**A designer.** Does each example say when to use it? Do the content guidelines give real wording?

**A developer.** Could they build it from Usage, Props, and What you need to do without opening the source?

## 3. Check what a script can't

- [ ] **Said once.** Nothing is explained in two sections (see [what goes where](component-documentation.md#what-goes-where)). Look hardest at examples and What you need to do.
- [ ] **No narration.** Example intros don't describe what the preview already shows.
- [ ] **Rule first.** Each bullet starts with the rule, not the background.
- [ ] **Numbers.** No "short", "small", or "a few" where a number exists.
- [ ] **Real words.** Labels and messages are quoted, Philippine, and realistic.
- [ ] **Alternatives named and linked.**
- [ ] **Tables** for three or more kinds, sizes, or states.
- [ ] **Accessibility split** into what Habi handles, what developers do, and what to check by hand, with claims the code supports.
- [ ] **Accurate.** Every prop, default, import, and behavior matches the source.
- [ ] **Links work.**

## 4. Run the project checks

`pnpm precommit` runs the registry, Prettier, ESLint, and the type check. Look at the page in the dev server if the layout changed.

## Severity

- **Wrong:** incorrect code, props, or accessibility claims. Fix before publishing.
- **Missing:** guidance people need to choose or use the component.
- **Wordy:** breaks a writing rule. Fix when you're editing the section anyway.
- **Unverified:** needs testing or a source check. Say so in the PR.
