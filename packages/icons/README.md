# @habi-ph/icons

The icons used in [Habi](https://habi.yiliya.studio), as SVG files and React components.

Habi is an unofficial design system for Philippine government services. It isn't affiliated with or endorsed by the Government of the Philippines.

```sh
npm install @habi-ph/icons
```

## React

```jsx
import { CheckBoldIcon } from "@habi-ph/icons/react";

<CheckBoldIcon className="size-5" />;
```

The React icons are hidden from screen readers. If a button only has an icon, give the button an `aria-label`.

## Other frameworks

Import the SVG file. This example uses Vite:

```js
import check from "@habi-ph/icons/svg/check-bold.svg?raw";
```

The files don't set a width or height, so you set the size yourself. They use `currentColor`, which makes them the same color as the text around them. Add `aria-hidden="true"` to decorative icons.

## Which style to use

Habi uses Bold for check, minus, close and status icons, and for most icons at 16px or 20px. It uses Linear for chevrons, arrows, the magnifier, and most icons at 24px or larger.

This package only has the icons Habi uses. They come from [Solar](https://www.figma.com/community/file/1166831539721848736), so look there if you need another one. Habi doesn't include brand logos or agency seals.

Hand-drawn icons made for Habi are planned. They will replace all the Solar icons.

## License

The code is [MIT](./LICENSE). The Solar icons are by 480 Design, licensed [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), so keep the credit if you copy one. [NOTICE](./NOTICE) lists them.
