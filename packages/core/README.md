# @habi-ph/core

The parts of [Habi](https://habi.yiliya.studio) that every framework shares: design tokens, the Tailwind theme, fonts and each component's classes. Use it to build Habi's components in Vue, Svelte, Solid or another component framework.

Habi is an unofficial design system for Philippine government services. It isn't affiliated with or endorsed by the Government of the Philippines.

You need **Tailwind CSS v4**.

## Set up

```sh
npm install @habi-ph/core
```

```css
@import "tailwindcss";
@import "@habi-ph/core/styles.css";
```

## Use a component's classes

Each file exports one [`cva()`](https://cva.style) function for each part of the component:

```js
import { buttonVariants } from "@habi-ph/core/variants/button";

buttonVariants({ kind: "danger" });
```

The classes react to state attributes such as `data-checked` and `data-disabled`, named as [Base UI](https://base-ui.com) names them. Your components have to set them.

## What's inside

| Import                          | What it is                                                                        |
| ------------------------------- | --------------------------------------------------------------------------------- |
| `@habi-ph/core/styles.css`      | The theme, the fonts and a Tailwind `@source` for every component                 |
| `@habi-ph/core/habi.css`        | The theme only: tokens, the `focus-ring` utility and page defaults                |
| `@habi-ph/core/fonts.css`       | The fonts only: Allo and JetBrains Mono                                           |
| `@habi-ph/core/habi-tokens.css` | The tokens only, as CSS variables and Tailwind theme values                       |
| `@habi-ph/core/tokens.json`     | The tokens as JSON                                                                |
| `@habi-ph/core/variants/<name>` | One component's classes, such as `variants/button` or `variants/modal`            |
| `@habi-ph/core/cn`              | `cn()`, which merges classes without dropping Habi's text styles and radius roles |

`habi-tokens.css` replaces Tailwind's default color palette, so classes like `bg-blue-500` no longer exist.

If you copy Habi's React components with the shadcn CLI, import `habi.css` and `fonts.css` instead of `styles.css`. Your project already has the classes, and Tailwind then builds only the ones you use.

## Versions

While Habi is at 0.x, a minor version can break your port: it may rename or remove a state attribute, a `cva()` export or option, or a token. Patches only adjust how things look.

## License

[MIT](./LICENSE). The fonts are installed as dependencies under the SIL Open Font License 1.1.
