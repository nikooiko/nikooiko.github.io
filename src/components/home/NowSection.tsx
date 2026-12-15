import { Link } from "gatsby";
import { ArrowRight } from "lucide-react";
import * as React from "react";

// "Now": the two things Nikos does today, each pointing to the page with the detail.
const rows = [
  {
    label: "Day job",
    title: "VP of Engineering at Kariera Group",
    text: "I oversee three engineering squads and align technical strategy with product and business goals.",
    to: "/cv/",
    cta: "Full CV",
  },
  {
    label: "Studio",
    title: "DTP Tech, an independent game studio",
    text: "Two games in development: Shuttered Hearth and REMANENCE.",
    to: "/projects/#studio",
    cta: "The games",
  },
];

export const NowSection: React.FC = () => (
  <section className="px-4 mt-10 sm:mt-14 max-w-2xl w-full">
    <h2 className="text-3xl sm:text-4xl mb-4">Now</h2>
    <ul>
      {rows.map((row) => (
        <li
          key={row.label}
          className="border-t border-border py-5 grid gap-1 sm:grid-cols-[8rem_1fr] sm:gap-6"
        >
          <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground pt-1.5">
            {row.label}
          </p>
          <div className="flex flex-col gap-1">
            <h3 className="font-serif text-2xl leading-tight">{row.title}</h3>
            <p className="text-muted-foreground">{row.text}</p>
            <Link
              to={row.to}
              className="group mt-1 inline-flex w-fit items-center gap-2 border-b border-current py-1 text-[0.9375rem] transition-[gap] duration-300 hover:gap-3 motion-reduce:transition-none"
            >
              {row.cta}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </li>
      ))}
    </ul>
  </section>
);
