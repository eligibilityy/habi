# @habi-ph/icons

The icons [Habi](https://habi.yiliya.studio)'s components use, as raw SVGs for any framework and as React components.

Habi is an unofficial design system for Philippine government services. It isn't affiliated with or endorsed by the Government of the Philippines.

```sh
npm install @habi-ph/icons
```

## React

```jsx
import { CheckBoldIcon } from "@habi-ph/icons/react";

<CheckBoldIcon className="size-5" />;
```

React icons are hidden from screen readers. Name the control around them instead.

## Other frameworks

Import the raw SVG. With Vite:

```js
import check from "@habi-ph/icons/svg/check-bold.svg?raw";
```

The SVGs have no width or height, so set a size. They use `currentColor`, so they take the color of the text around them. Add `aria-hidden="true"` where the icon is decorative.

## Which style to use

- **Bold:** check, minus, close and status icons.
- **Linear:** chevrons, arrows, the magnifier and icons at 24px.

This package holds only the icons Habi uses. For others, use [Solar](https://www.figma.com/community/file/1166831539721848736), the set they come from. Habi doesn't include brand logos or agency seals.

## License

The code is [MIT](./LICENSE). The Solar icons are by 480 Design, licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), so keep the credit if you copy one. [NOTICE](./NOTICE) lists them.
