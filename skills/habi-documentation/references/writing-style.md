# Habi writing style

Habi sounds like a helpful colleague: plain, direct, and specific. It writes for designers, developers, and service teams with different levels of experience, many reading in their second language.

## Contents

- The rules
- Length limits
- Terminology
- Words to cut
- Examples and Philippine context
- Editing existing pages

## The rules

### Lead with the rule, then give the reason

Say what to do first. Add the reason in the same sentence or the next one, so people know when the rule can bend.

> Use one primary button per screen, so people can see what to do next.

Avoid:

> Since people need to be able to see what to do next on each screen, it's a good idea to limit the number of primary buttons.

### One idea per bullet

A bullet is a bold rule plus at most one sentence. If it needs more, it's two rules, or the extra detail belongs in another section.

> - **Start with a verb** and say what will happen: "Pay ₱145.00", not "Submit".

Avoid:

> - **Write clear labels.** Labels should start with a verb. They should say what happens. Use the amount for payments. Avoid generic words like "Submit".

Bold lead-ins are the rule itself ("Start with a verb"), not a topic label ("Labels").

### Say it once

Every fact has one home on the page. [What goes where](component-documentation.md#what-goes-where) lists them. If another section needs the fact, mention it in a few words and let the home section explain it.

For example, Button's "Icon only" example says icon-only buttons need an `aria-label`. The reason and the details live in **What you need to do**, not in both places.

### Numbers, not adjectives

"Short", "small", and "a few" mean different things to different people. Give the number.

| Instead of         | Write              |
| ------------------ | ------------------ |
| Keep it short      | One to three words |
| A large target     | 48px tall          |
| Don't use too many | Up to five options |

Numbers describe Habi itself: sizes, spacing, and limits set in its code. Don't set numbers for things that depend on the service, like file sizes, option counts, or time limits. Teams use Habi for jobs you can't predict, so give the reason instead: "Keep file limits generous. Phone photos are often 3 to 5 MB."

### Show real words

Quote real labels, hints, and messages from Philippine government services. A "not" contrast teaches faster than a description.

> "NBI clearance", not "Application for NBI Clearance Certificate".

### Name the alternative

When saying not to use a component, say what to use instead, linked, and why.

> **It goes to another page.** Use a [Link](/docs/components/link).

### Compare in tables

When a component has three or more kinds, sizes, or states, compare them in a table. Keep cells to fragments.

| Kind      | Use it for                                           |
| --------- | ---------------------------------------------------- |
| Primary   | The main action on the screen. One per screen.       |
| Secondary | Other actions people may need.                       |
| Danger    | Deleting something, or actions that can't be undone. |

Two options read fine in a sentence.

### Scope every claim

Say what Habi does, and name the standard: "Buttons are 48px tall, above the 24 × 24px minimum target size in WCAG 2.2." Don't write "fully accessible", "accessible to everyone", or "WCAG compliant" unless it was tested, and then say how.

## Length limits

These are limits, not targets. A page that needs less should use less. `scripts/check-page.mjs` flags anything over them.

| What                                  | Limit                                           |
| ------------------------------------- | ----------------------------------------------- |
| Description (frontmatter)             | One sentence, 15 words or fewer                 |
| Any sentence                          | 25 words. Most should be 10 to 18.              |
| A bullet                              | A bold rule plus one sentence                   |
| An example's intro                    | Three sentences                                 |
| When to use                           | 120 words                                       |
| Content guidelines                    | 120 words, usually three to five bullets        |
| Accessibility (all three parts)       | 320 words                                       |
| Related components                    | One line each, 10 words or fewer after the link |
| Whole page (prose, not code or props) | 800 words                                       |

Going over a limit is sometimes right, for example a complex form pattern. If so, check that every sentence earns its place.

## Terminology

| Prefer     | Not                                                |
| ---------- | -------------------------------------------------- |
| People     | Users, visitors, customers                         |
| Component  | Element, control, widget                           |
| Text input | Input box, text field                              |
| Select     | Dropdown, dropdown menu                            |
| Focus      | Active state (for keyboard focus)                  |
| Disabled   | Inactive, unavailable                              |
| Kind       | Variant, type (Habi's style prop is `kind`)        |
| Hint       | Helper text, help text (the prop is `description`) |
| Required   | Mandatory, compulsory                              |
| Check      | Tick ("check", "checked", "uncheck")               |
| Color      | Colour (Habi uses American spelling)               |

- "Screen reader users" and "keyboard users" are fine. They're the standard accessibility terms.
- Say "developers" and "designers" for the people building services.
- Write sizes with a multiplication sign: "24 × 24px".
- Use Habi's component names, even when other systems use different ones.
- Use sentence case for headings, and English for the docs.

## Words to cut

| Cut                                           | Why                                                               |
| --------------------------------------------- | ----------------------------------------------------------------- |
| very, really, simply, easily, just, basically | Add length, not meaning. ("Not just" meaning "not only" is fine.) |
| please, note that, in order to                | Say the thing.                                                    |
| important, crucial, essential                 | Say the consequence: what goes wrong.                             |
| utilize, leverage, robust, seamless           | Jargon. Use "use", or say what it does.                           |
| should be able to                             | "Can", or a direct instruction.                                   |
| it is recommended that                        | An imperative: "Use…", "Don't…".                                  |
| Exclamation marks                             | Habi doesn't shout.                                               |

## Examples and Philippine context

Use realistic, fictional details from Philippine government services: an NBI clearance, a passport appointment, a PhilSys ID, paying a fee in pesos (₱), checking an application's status, a barangay certificate.

Consider mobile phones, slow or metered data, and people reading in their second language. Mention these only where they change what someone should do.

Don't invent translations of legal or official terms. Include Filipino examples only when they explain a content decision.

## Editing existing pages

Don't rewrite text just to make it sound different. Keep sentences that are clear and accurate. Change what breaks a rule above, and leave the rest alone.
