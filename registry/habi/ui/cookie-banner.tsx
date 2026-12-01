"use client";

import {
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
} from "react";

import { cn } from "@/registry/habi/lib/utils";
import { Button } from "@/registry/habi/ui/button";
import {
  cookieBannerActionsVariants,
  cookieBannerButtonVariants,
  cookieBannerContentVariants,
  cookieBannerTitleVariants,
  cookieBannerVariants,
} from "@/registry/habi/ui/cookie-banner.variants";
import { Link, type LinkProps } from "@/registry/habi/ui/link";

type CookieChoice = "accepted" | "rejected";

type CookieBannerProps = Omit<
  ComponentProps<"section">,
  "className" | "title"
> & {
  className?: string;
  /** "Cookies on [service]", like "Cookies on NBI Clearance". An h2. */
  title: ReactNode;
  /** The cookies page, with the full list of cookies. */
  cookiesHref?: string;
  /** Your router's link to the cookies page, like `<NextLink href="/cookies" />`. */
  cookiesLinkRender?: LinkProps["render"];
  /** Runs when people accept or reject. Save the choice here, and only set analytics cookies once they accept. */
  onChoice?: (choice: CookieChoice) => void;
  /** Runs when people hide the confirmation. */
  onHide?: () => void;
  /** Names the banner for screen readers. */
  label?: string;
  acceptLabel?: string;
  rejectLabel?: string;
  viewCookiesLabel?: string;
  acceptedMessage?: ReactNode;
  rejectedMessage?: ReactNode;
  hideLabel?: string;
  changeSettingsLabel?: string;
  /** What the service needs, and what you'd like to add and why. Paragraphs. */
  children?: ReactNode;
};

function CookieBanner({
  className,
  title,
  cookiesHref,
  cookiesLinkRender,
  onChoice,
  onHide,
  label = "Cookie banner",
  acceptLabel = "Accept analytics cookies",
  rejectLabel = "Reject analytics cookies",
  viewCookiesLabel = "View cookies",
  acceptedMessage = "You’ve accepted analytics cookies. You can change your cookie settings at any time.",
  rejectedMessage = "You’ve rejected analytics cookies. You can change your cookie settings at any time.",
  hideLabel = "Hide cookie message",
  changeSettingsLabel = "Change cookie settings",
  children = (
    <>
      <p>We use some essential cookies to make this service work.</p>
      <p>
        We’d also like to use analytics cookies so we can understand how you use
        the service and make improvements.
      </p>
    </>
  ),
  ...props
}: CookieBannerProps) {
  const [choice, setChoice] = useState<CookieChoice | null>(null);
  const [hidden, setHidden] = useState(false);
  const confirmationRef = useRef<HTMLDivElement>(null);

  // The buttons people pressed are gone, so move focus to the confirmation, which reads it out.
  useEffect(() => {
    if (choice) confirmationRef.current?.focus();
  }, [choice]);

  if (hidden) return null;

  const choose = (next: CookieChoice) => {
    setChoice(next);
    onChoice?.(next);
  };

  const cookiesLink = (text: string) => (
    <Link standalone href={cookiesHref} render={cookiesLinkRender}>
      {text}
    </Link>
  );

  return (
    <section
      data-slot="cookie-banner"
      data-state={choice ?? "choice"}
      aria-label={label}
      className={cn(cookieBannerVariants(), className)}
      {...props}
    >
      {choice ? (
        <div
          ref={confirmationRef}
          role="alert"
          tabIndex={-1}
          className={cookieBannerContentVariants()}
        >
          <p>{choice === "accepted" ? acceptedMessage : rejectedMessage}</p>
          <div className={cookieBannerActionsVariants()}>
            <Button
              kind="tertiary"
              className={cookieBannerButtonVariants()}
              onClick={() => {
                setHidden(true);
                onHide?.();
              }}
            >
              {hideLabel}
            </Button>
            {cookiesLink(changeSettingsLabel)}
          </div>
        </div>
      ) : (
        <div className={cookieBannerContentVariants()}>
          <h2 className={cookieBannerTitleVariants()}>{title}</h2>
          {children}
          <div className={cookieBannerActionsVariants()}>
            <Button
              kind="tertiary"
              className={cookieBannerButtonVariants()}
              onClick={() => choose("accepted")}
            >
              {acceptLabel}
            </Button>
            <Button
              kind="tertiary"
              className={cookieBannerButtonVariants()}
              onClick={() => choose("rejected")}
            >
              {rejectLabel}
            </Button>
            {cookiesLink(viewCookiesLabel)}
          </div>
        </div>
      )}
    </section>
  );
}

export {
  CookieBanner,
  cookieBannerVariants,
  type CookieBannerProps,
  type CookieChoice,
};
