// Icons only the docs site uses. Solar by 480 Design, licensed CC BY 4.0
// (https://creativecommons.org/licenses/by/4.0/).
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

export function HamburgerMenuLinearIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <g
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.5"
      >
        <path d="M20 7L4 7" />
        <path d="M20 12L4 12" />
        <path d="M20 17L4 17" />
      </g>
    </Svg>
  );
}
