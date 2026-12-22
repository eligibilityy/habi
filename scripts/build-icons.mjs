// Builds everything made from the raw icons in packages/icons/svg/:
//   - packages/icons/src/react.tsx: a React component for each icon.
//   - packages/icons/NOTICE: the credit for the icons that come from Solar.
// Add an icon by adding its SVG. Start a Solar icon's file with SOLAR_CREDIT.

import { readFile, readdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { format } from "prettier";

const SVG_DIR = "packages/icons/svg";
const REACT = "packages/icons/src/react.tsx";
const NOTICE = "packages/icons/NOTICE";
const SOLAR_CREDIT =
  "<!-- Solar by 480 Design, CC BY 4.0: https://creativecommons.org/licenses/by/4.0/ -->";

// "alt-arrow-down-linear" → "AltArrowDownLinearIcon"
const toComponentName = (name) =>
  `${name.replace(/(^|-)(\w)/g, (_, __, letter) => letter.toUpperCase())}Icon`;

const files = (await readdir(SVG_DIR))
  .filter((file) => file.endsWith(".svg"))
  .sort();

const icons = await Promise.all(
  files.map(async (file) => {
    const source = await readFile(path.join(SVG_DIR, file), "utf8");
    const svg = source.match(
      /<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" viewBox="0 0 24 24" fill="none">([\s\S]*)<\/svg>\s*$/,
    );
    if (!svg) {
      throw new Error(
        `${SVG_DIR}/${file} needs xmlns, viewBox="0 0 24 24" and fill="none" on its <svg>, in that order and nothing else.`,
      );
    }
    return {
      file,
      name: toComponentName(path.basename(file, ".svg")),
      isSolar: source.startsWith(SOLAR_CREDIT),
      // stroke-width → strokeWidth
      jsx: svg[1].replace(
        / ([a-z]+(?:-[a-z]+)+)=/g,
        (_, attribute) =>
          ` ${attribute.replace(/-([a-z])/g, (__, letter) => letter.toUpperCase())}=`,
      ),
    };
  }),
);

const react = `
// Habi's icons: Solar by 480 Design (https://www.figma.com/community/file/1166831539721848736),
// licensed CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/). Keep this credit.
// Bold for check, minus, close and status icons; Linear for chevrons, the
// magnifier, arrows and 24px icons. Names are Solar's, plus the style.
import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

// Every icon is decorative by default. Give the control around it a name.
function Svg(props: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      data-slot="icon"
      {...props}
    />
  );
}

${icons
  .map(
    ({ name, jsx }) => `export function ${name}(props: IconProps) {
  return <Svg {...props}>${jsx}</Svg>;
}`,
  )
  .join("\n\n")}
`;
await writeFile(REACT, await format(react, { parser: "typescript" }));

const solar = icons.filter((icon) => icon.isSolar);
await writeFile(
  NOTICE,
  `@habi-ph/icons

The icons listed here come from the Solar icon set by 480 Design:
https://www.figma.com/community/file/1166831539721848736

They are licensed under Creative Commons Attribution 4.0 International
(CC BY 4.0): https://creativecommons.org/licenses/by/4.0/

Changes made for Habi: colors replaced with currentColor, sizes removed, and
React components generated from the SVGs.

${solar.map(({ file, name }) => `- svg/${file} (${name})`).join("\n")}

Everything else in this package is under the MIT License. See LICENSE.
`,
);

console.log(
  `Wrote ${REACT} and ${NOTICE} (${icons.length} icons, ${solar.length} from Solar)`,
);
