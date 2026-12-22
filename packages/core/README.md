# @habi-ph/core

Design tokens, a Tailwind theme, fonts and component classes from [Habi](https://habi.yiliya.studio). Use this package to build Habi's components in Vue, Svelte, Solid or another component framework. The [porting guide](https://habi.yiliya.studio/docs/porting) explains how.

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

The classes style components based on attributes like `data-checked` and `data-disabled`. Your components set those attributes. The porting guide [lists all of them](https://habi.yiliya.studio/docs/porting#state-attributes).

## What's inside

| Import                          | What it is                                                                 |
| ------------------------------- | -------------------------------------------------------------------------- |
| `@habi-ph/core/styles.css`      | The theme, the fonts and a Tailwind `@source` for every component          |
| `@habi-ph/core/habi.css`        | The theme only: tokens, the `focus-ring` utility and page defaults         |
| `@habi-ph/core/fonts.css`       | The fonts only: Allo and JetBrains Mono                                    |
| `@habi-ph/core/habi-tokens.css` | The tokens only, as CSS variables and Tailwind theme values                |
| `@habi-ph/core/tokens.json`     | The tokens as JSON                                                         |
| `@habi-ph/core/variants/<name>` | One component's classes, such as `variants/button` or `variants/modal`     |
| `@habi-ph/core/cn`              | `cn()`, which merges classes and keeps Habi's text styles and radius roles |

`habi-tokens.css` replaces Tailwind's default color palette, so classes like `bg-blue-500` no longer exist.

If you copy Habi's React components with the shadcn CLI, import `habi.css` and `fonts.css` instead of `styles.css`. Those components come with their own classes, so you don't need the ones in `styles.css`.

## Versions

While Habi is at 0.x, a minor version can rename or remove a state attribute, a `cva()` export or option, or a token. Read the release notes before you update. Patch versions only change styles.

## License

[MIT](./LICENSE). The fonts are installed as dependencies under the SIL Open Font License 1.1.
