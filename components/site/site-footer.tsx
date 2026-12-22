import { figmaUrl, githubUrl } from "@/lib/shared";
import { Link } from "@/registry/habi/ui/link";

const links = [
  { label: "GitHub", href: githubUrl },
  { label: "Figma", href: figmaUrl },
  { label: "MIT License", href: `${githubUrl}/blob/main/LICENSE` },
  { label: "Made by yiliya.studio", href: "https://yiliya.studio" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-border-subtle-01">
      <div className="mx-auto flex w-full max-w-310 flex-col gap-4 px-5 py-8 sm:px-8 lg:flex-row lg:items-center lg:justify-between xl:px-5">
        <p className="text-body-sm text-text-secondary">
          Habi is an independent project. It isn&apos;t made or endorsed by the
          Philippine government.
        </p>
        <ul className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map(({ label, href }) => (
            <li key={label}>
              <Link size="small" standalone href={href}>
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
