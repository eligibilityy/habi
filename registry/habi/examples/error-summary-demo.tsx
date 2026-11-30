import {
  ErrorSummary,
  ErrorSummaryItem,
} from "@/registry/habi/ui/error-summary";

export default function ErrorSummaryDemo() {
  return (
    // A docs preview shouldn't take focus or change the page title.
    <ErrorSummary focusOnMount={false} pageTitlePrefix={null}>
      <ErrorSummaryItem href="#given-name">
        Enter your given name
      </ErrorSummaryItem>
      <ErrorSummaryItem href="#date-of-birth">
        Enter your date of birth
      </ErrorSummaryItem>
      <ErrorSummaryItem href="#valid-id">
        Upload a photo of your valid ID
      </ErrorSummaryItem>
    </ErrorSummary>
  );
}
