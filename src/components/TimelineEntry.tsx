import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { format, formatDuration, intervalToDuration } from "date-fns";
import {
  BriefcaseIcon,
  CalendarIcon,
  ChevronDownIcon,
  ChevronUpIcon,
  SparkleIcon,
} from "lucide-react";
import * as React from "react";
import { useNow } from "@/lib/now";

export type TimelineEntryProps = {
  link: string;
  logo: React.ReactNode;
  logoClasses?: string;
  at: string;
  industry?: string;
  skipDuration?: boolean;
  technologies?: { link: string; icon: React.ReactNode; name: string }[];
  /** The full stack as text (the logos show the main pieces; print shows only this). */
  stack?: string;
  history: {
    as: string;
    start: Date;
    end?: Date;
    what: React.ReactNode;
    hightlights?: React.ReactNode[];
  }[];
};

export const TimelineEntry: React.FC<TimelineEntryProps> = ({
  skipDuration,
  at,
  industry,
  logo,
  logoClasses,
  link,
  technologies,
  stack,
  history,
}) => {
  const { start, end, as, what, hightlights } = history[0];
  const rest = history.slice(1);
  const [expanded, setExpanded] = React.useState(true);
  const now = useNow();
  return (
    <li className="mb-4 ms-8">
      <span
        className={cn(
          `absolute flex items-center justify-center w-12 h-12 rounded-full -inset-s-6 mt-3 bg-secondary ring-1 ring-border `,
          logoClasses,
        )}
      >
        {logo}
      </span>
      <time className="mb-1 text-sm font-normal leading-none text-muted-foreground flex items-center">
        <CalendarIcon className="mr-2 h-4 w-4" />
        {format(start, "MMM. yyyy")} -{" "}
        {end ? format(end, "MMM. yyyy") : "Present"}
        {!skipDuration &&
          ` (${formatDuration(
            intervalToDuration({ start: start, end: end ?? now }),
            { format: ["years", "months"] },
          )})`}
      </time>
      <h3 className="font-serif text-2xl leading-tight text-foreground">
        {as} @{" "}
        <a
          href={link}
          className="hover:underline"
          target="_blank"
          rel="noopener noreferrer"
        >
          {at}
        </a>
      </h3>
      {industry && (
        <h4 className="text-sm font-light leading-tight text-foreground flex items-center">
          <BriefcaseIcon className="mr-2 h-4 w-4" />
          {industry}
        </h4>
      )}
      {technologies && (
        <div className="print:hidden flex flex-row gap-1 flex-wrap justify-between">
          {technologies.map(({ link, icon, name }) => (
            <TooltipProvider key={name}>
              <Tooltip>
                <TooltipTrigger asChild>
                  <a
                    href={link}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Show technology"
                  >
                    {icon}
                  </a>
                </TooltipTrigger>
                <TooltipContent
                  side="bottom"
                  className="py-0 px-2 font-mono text-xs"
                >
                  {name}
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          ))}
        </div>
      )}
      {stack && (
        <p className="mt-2 mb-2 text-sm text-muted-foreground">
          <span className="font-mono text-xs uppercase tracking-wider">Stack</span>{" "}
          {stack}
        </p>
      )}
      <div className="text-base font-normal text-muted-foreground">{what}</div>
      {hightlights?.length && (
        <>
          <h5 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mt-4 print:mt-2">
            Key Highlights
          </h5>
          <ul className="mt-2 list-disc list-inside text-sm italic">
            {hightlights.map((highlight, hIndex) => (
              <li key={hIndex} className="flex items-start">
                <SparkleIcon className="mr-2 h-4 w-4 mt-1 shrink-0" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </>
      )}
      {rest.length > 0 && (
        <button
          onClick={() => setExpanded((v) => !v)}
          className="print:hidden mt-3 flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
        >
          {expanded ? (
            <>
              <ChevronUpIcon className="h-4 w-4" />
              Hide {rest.length} earlier {rest.length === 1 ? "role" : "roles"}
            </>
          ) : (
            <>
              <ChevronDownIcon className="h-4 w-4" />
              Show {rest.length} earlier {rest.length === 1 ? "role" : "roles"}
            </>
          )}
        </button>
      )}
      {expanded &&
        rest.map((h) => (
          <React.Fragment key={h.start.toISOString()}>
            <div className="h-4" />
            {/* Browsers don't print backgrounds: on paper the dot is all border. */}
            <div className="absolute w-3 h-3 bg-border rounded-full mt-8 -inset-s-1.5 border border-background print:border-[0.375rem] print:border-border" />
            <time className="print:block mb-1 text-sm font-normal leading-none text-muted-foreground">
              {format(h.start, "MMM. yyyy")} -{" "}
              {h.end ? format(h.end, "MMM. yyyy") : "Present"} (
              {formatDuration(
                intervalToDuration({
                  start: h.start,
                  end: h.end ?? now,
                }),
                { format: ["years", "months"] },
              )}
              )
            </time>
            <h3 className="font-serif text-2xl leading-tight text-foreground">
              {h.as}
            </h3>
            <div className="text-base font-normal text-muted-foreground">
              {h.what}
            </div>
            {h.hightlights?.length && (
              <>
                <h4 className="font-mono text-xs uppercase tracking-wider text-muted-foreground mt-4 print:mt-2">
                  Key Highlights
                </h4>
                <ul className="mt-2 list-disc list-inside text-sm italic">
                  {h.hightlights.map((highlight, hIndex) => (
                    <li key={hIndex} className="flex items-start">
                      <SparkleIcon className="mr-2 h-4 w-4 mt-1 shrink-0" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </React.Fragment>
        ))}
    </li>
  );
};
