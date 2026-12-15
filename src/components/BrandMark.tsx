import mark from "@/data/mark.json";
import * as React from "react";

/** The "Cut" mark (docs/design.md), inline so it follows the text colour. Drawn by tools/make-logo.py. */
export const BrandMark: React.FC<{ className?: string }> = ({ className }) => {
  const id = React.useId().replace(/:/g, "");
  return (
    <svg
      viewBox="96 96 320 320"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={`${id}n`}>
          <path d={mark.nClip} />
        </clipPath>
        <clipPath id={`${id}o`}>
          <path d={mark.oClip} />
        </clipPath>
        <clipPath id={`${id}v`}>
          <rect x="96" y="96" width="320" height="320" />
        </clipPath>
      </defs>
      <g fill="currentColor" clipPath={`url(#${id}v)`}>
        <path clipPath={`url(#${id}n)`} d={mark.n} />
        <path clipPath={`url(#${id}o)`} fillRule="evenodd" d={mark.o} />
      </g>
    </svg>
  );
};
