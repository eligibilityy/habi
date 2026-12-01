import { Link } from "@/registry/habi/ui/link";

export default function LinkExternal() {
  return (
    <p className="text-body-md">
      Habi&apos;s icons are Solar, by{" "}
      <Link
        href="https://www.figma.com/community/file/1166831539721848736"
        rel="noreferrer"
      >
        480 Design
      </Link>
      .
    </p>
  );
}
