# Developer documentation

How to document Habi's React components: installation, usage code, props, and composition.

## Source of truth

In order: the component's implementation, its exported TypeScript types, its demos in `registry/habi/examples/`, then project docs and config. Base UI and shadcn/ui inform the docs, but they don't prove Habi behaves the same. Check them against the installed version.

## Installation

Shared setup lives on [Set up Habi](/docs/installation): the Allo font, Habi's stylesheets, the `cn` helper, and import paths. Link to it, don't repeat it.

`pnpm registry` (`scripts/build-registry.mjs`) writes each page's Installation section from the component's imports:

- The **Command** tab's `npx shadcn@latest add https://habi.yiliya.studio/r/<name>.json` line.
- The **Manual** tab's `npm install` line, listing only the packages the component and its `.variants.ts` file import.
- The "Add its classes, in a file next to it:" `<ComponentSource>` block, if it's missing.

Don't copy these from another page or edit them by hand.

## Usage

The smallest example that works:

- Import the real exports, from `@/components/ui/<name>`.
- Use valid props and realistic content.
- Leave out unrelated app logic, like fetching or routing.
- Never present pseudocode as working code.

For compound components, list the parts after the code: which are required, how they nest, and what each one is for, in one sentence each.

## Props

```mdx
<PropsTable
  rows={[
    {
      name: "kind",
      type: '"primary" | "secondary"',
      default: '"primary"',
      description: "How much emphasis the button has.",
    },
  ]}
/>
```

- Copy the type from the TypeScript definition. List union values in full.
- Give the default only when the code sets one.
- Set `required: true` when the type doesn't mark the prop optional.
- The description says what the prop does, in one sentence or fragment. Add an accessibility consequence if there is one ("Needs an `aria-label`").
- For callbacks, say when they run and what they receive: "Called when people type, clear the field or pick a suggestion."
- Don't document internal props.

After the table, one line on what else it accepts: "Button also accepts the other props of Base UI's [Button](…) and of the HTML `<button>` element, like `onClick`."

Components that are only a styled element can say so instead of a table: "`InsetText` is a `<div>` and accepts its props."

## State

When a component can be controlled, name the pair (`value` and `onValueChange`, `defaultValue` for uncontrolled) in the props table. Add an example only when the controlled case changes how people use it, like validating from a server.

## Styling

Habi's classes live in `<component>.variants.ts`, one `cva()` export per part. Point developers to props (`kind`, `size`) and `className` for layout like width. Don't recommend overriding Habi's colors, spacing, or focus styles.

## Verify

Before publishing, check imports, prop names, types, defaults, and dependencies against the source. Run `pnpm precommit`. Say "checked against the source" for things you read, and "tested" only for things you ran.
