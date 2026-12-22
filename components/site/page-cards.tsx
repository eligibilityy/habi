import { PictureCard } from "@/components/site/picture-card";
import { pagePictures } from "@/components/site/page-pictures";
import { getPagesIn } from "@/lib/page-groups";

/**
 * Cards for the pages in a sidebar section, or one group of it. The text is
 * each page's `summary`, and the picture is in page-pictures.tsx.
 */
export function PageCards({
  section,
  group,
}: {
  section: string;
  group?: string;
}) {
  return (
    <div className="not-prose grid gap-x-6 lg:grid-cols-2 lg:gap-y-6 xl:grid-cols-3">
      {getPagesIn(section, group).map((page) => {
        const slug = page.slugs.at(-1) ?? "";
        const picture = pagePictures[slug];
        if (!page.data.summary || !picture) {
          throw new Error(
            `${page.url} needs a card. Add a summary to its frontmatter, and a picture to components/site/page-pictures.tsx.`,
          );
        }
        return (
          <PictureCard
            key={page.url}
            list
            // Without groups, the cards come straight after the page title.
            heading={group ? "h3" : "h2"}
            title={page.data.title}
            description={page.data.summary}
            href={page.url}
            pictureClassName={picture.className}
          >
            {picture.content}
          </PictureCard>
        );
      })}
    </div>
  );
}
