import { formatDateLocalized } from "@/lib/date-formatting";
import { cn } from "@/utils/cn";

interface LegalDocumentProps {
  children: React.ReactNode;
  lastUpdated: string;
  title: string;
}

const LegalDocument: React.FC<LegalDocumentProps> = ({ children, lastUpdated, title }) => (
  <article
    className={cn(
      "prose prose-base mx-auto max-w-2xl px-4 py-12",
      "prose-headings:text-base-content prose-p:text-base-content/90 prose-strong:text-base-content",
      "prose-a:text-primary prose-p:leading-[1.75] prose-li:leading-[1.75]",
    )}
  >
    <header className="not-prose border-base-200 mb-8 space-y-3 border-b pb-6">
      <h1 className="text-3xl font-bold sm:text-4xl">{title}</h1>
      <p className="text-base-content/70 text-sm">
        最後更新：<time dateTime={lastUpdated}>{formatDateLocalized(lastUpdated)}</time>
      </p>
    </header>
    {children}
  </article>
);

export default LegalDocument;
