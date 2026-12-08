import { Fragment } from "react";

/* Numbers a recruiter should catch while skimming: 21×, 93%, 848, 3.5M+,
   1,000+, 0.68 GB. Not years (2026), and not digits inside names (GPT-2,
   ResNet-50, MIS515, F1) or brand names (7-Eleven). */
const NUMBER =
  /(?<![A-Za-z\-\d.])(\d+(?:[.,]\d+)*(?:×|%|\+|M\b|K\b)?(?:\s(?:GB|seconds|minutes))?)(?!-[A-Z])/g;
const YEAR = /^(19|20)\d\d$/;

export default function Emphasize({ text }: { text: string }) {
  const parts = text.split(NUMBER);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 && !YEAR.test(part) ? (
          <strong key={i} className="font-semibold text-foreground">
            {part}
          </strong>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
}

/** Screen-reader note for links that open a new tab. */
export function NewTab() {
  return <span className="sr-only"> (opens in a new tab)</span>;
}
