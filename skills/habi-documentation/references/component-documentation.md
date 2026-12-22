# Component documentation

What goes on a Habi component page, in what order, and how to write each section.

## Contents

- Page structure
- What goes where
- Section by section
- Optional sections

## Page structure

Every component page uses these sections, in this order, so pages are easy to compare. Keep a section short when there's little to say rather than dropping it. Examples and Content guidelines can be left out when there's nothing to put in them.

1. **Frontmatter:** `title`, `description` and `summary`.
2. **Preview:** `<ComponentPreview name="<name>-demo" />`, with no heading.
3. **When to use**
4. **Installation**
5. **Usage**
6. **Examples**
7. **Content guidelines**
8. **Props**
9. **Accessibility**, with `### What Habi handles`, `### What you need to do` and `### Check by hand`
10. **Related components**
11. **Figma:** "[Open <Name> in the Habi Figma file](…?node-id=…)."

## What goes where

Each kind of fact has one home. Other sections can mention it in a few words, but only the home explains it.

| Fact                                           | Home                |
| ---------------------------------------------- | ------------------- |
| Whether to use the component, and what instead | When to use         |
| How the parts fit together                     | Usage               |
| When and how to use an option, with its demo   | Examples            |
| The words: labels, hints, errors, messages     | Content guidelines  |
| What one prop does                             | Props               |
| Behavior people get without extra work         | What Habi handles   |
| What developers must add or avoid              | What you need to do |
| What to try by hand in the finished service    | Check by hand       |
| Components that work with this one             | Related components  |

The most common repeat is an accessibility duty explained in an example and again in **What you need to do**. Keep the example to a clause ("needs an `aria-label`"), and the full rule in **What you need to do**.

## Section by section

### Description

One sentence, 15 words or fewer, saying what the component helps people do. It's also the page's meta description.

- **Pattern:** "Lets people [do something], like [real example]." Use a different verb when it reads better: "Takes people…", "Shows…", "Tells people…".
- **Not appearance:** "Lets people select one or more options", not "A small square that can be checked".

### Summary

The few words on the component's card on the Components page, and under its name in search. Aim for 10 words or fewer, and say what it does as an instruction: "Enter a mobile number, with +63 already filled in."

### When to use

Open with "Use a [component] when…" or "Use [component] to…", then two to four bullets of real cases, or one sentence if there's only one case.

Then "Use something else when:" with one bullet per alternative:

> - **It goes to another page.** Use a [Link](/docs/components/link).

The bold part is the situation. The rest names the alternative and, only if it isn't obvious, gives the reason in one sentence. Don't impose fixed thresholds (like "more than five options") without saying what they depend on.

### Installation

Generated. `pnpm registry` writes the shadcn command and the `npm install` line from the component's imports. Keep the `<InstallationTabs>` structure and don't edit the commands by hand. See [developer documentation](developer-documentation.md#installation).

### Usage

The smallest working example. For compound components, follow it with "The parts:" and one bullet per part, saying what it is in one sentence. Mention layout facts here (like "up to 640px wide") only when developers need them.

### Examples

One `###` per option or situation, with a `<ComponentPreview>`. The intro says when to use it and what to watch for, in one to three sentences. Don't describe what the preview already shows.

- Headings name the situation: "With an icon", "While it works", "Errors from your server".
- Three or more kinds, sizes, or states go in a table (see [Writing style](writing-style.md#compare-in-tables)).
- Validation examples link to [Field](/docs/components/field) for the shared error pattern rather than explaining it again.

### Content guidelines

Three to five bullets about the words people see. Each one is a rule in bold with a quoted example:

> - **Start with a verb** and say what will happen: "Pay ₱145.00", not "Submit".

Cover what's specific to this component. Shared rules, like how to write error messages, live on [Field](/docs/components/field). Link to them rather than repeating them.

### Props

A `<PropsTable>` per part (`###` per part for compound components). Each description is one sentence or fragment saying what the prop does, not its type. Then one line on which HTML or Base UI props it also accepts. See [developer documentation](developer-documentation.md#props).

### Accessibility

Three lists, so developers can see at a glance what's left for them.

- **What Habi handles:** behavior that's built in. Lead each bullet with the topic (`**Keyboard:**`, `**Focus:**`, `**Size:**`), then what happens. Only list what a developer would otherwise have to build or check. Leave out attributes nobody would get wrong.
- **What you need to do:** duties, each starting with a verb in bold (`**Name the field**`), then the reason. Order them by how badly things break if skipped.
- **Check by hand:** one or two checks only this component needs, that a machine can't judge. Each starts with what to do in bold (`**Listen to the group.**`), then what should happen. Checks for every page (keyboard, zoom, screen reader, errors) live on the [Accessibility page](/docs/accessibility), so don't repeat them. If the component needs nothing more, write "Nothing beyond the [checks for every page](/docs/accessibility#check-every-page-by-hand)."

Describe keyboard behavior with `<kbd>` keys. For overlays, cover where focus goes on open, whether it's trapped, how to close it, and where focus returns. Name WCAG 2.2 criteria when a rule comes from one. Don't claim more than the code does.

### Related components

One line each: a link, then 10 words or fewer on the relationship. "[Tooltip](/docs/components/tooltip): names an icon-only button." Don't restate the reasons already given in When to use.

### Figma

"[Open <Name> in the Habi Figma file](https://www.figma.com/design/D3nJzUeqpGlyMpimlesib6?node-id=…)."

## Optional sections

Add these only when the component needs them. Keep them in the order above.

- **Known issues:** a limitation people should know about, like a screen reader that announces something wrongly. Say what happens, who's affected, and the workaround. Put it after Accessibility.
- **Anatomy:** for components whose parts aren't obvious from the preview. A lettered list of parts, after Usage.
