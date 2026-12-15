import { StaticImage } from "gatsby-plugin-image";
import * as React from "react";
import { TimelineEntry, TimelineEntryProps } from "../TimelineEntry";

const education: TimelineEntryProps[] = [
  {
    at: "University of Thessaly",
    logo: (
      <StaticImage
        src="../../images/ece_uth_logo.png"
        loading="eager"
        alt="ece_uth"
        className="rounded-full"
        width={48}
      />
    ),
    logoClasses: "bg-white",
    link: "https://uth.gr",
    skipDuration: true,
    history: [
      {
        as: "M.Sc.",
        end: new Date("2018-09-15T12:00:00.000Z"),
        start: new Date("2012-09-15T12:00:00.000Z"),
        what: (
          <>
            <a
              href="https://www.e-ce.uth.gr/"
              className="hover:underline"
              target="_blank"
              rel="noopener noreferrer"
            >
              Electrical and Computer Engineering.
            </a>
            <p className="mt-4">
              Specialized in <b>embedded systems</b> and{" "}
              <b>wireless sensor networks</b>, building on a foundation of{" "}
              <b>low-level programming</b> (POSIX) and{" "}
              <b>distributed systems</b>. This background shaped my approach to
              IoT platforms and scalable software architecture.
            </p>
          </>
        ),
      },
    ],
  },
];

export const EducationSection: React.FC = () => {
  return (
    <section className="px-4 mt-10 sm:mt-14 max-w-2xl">
      <h2 className="text-3xl sm:text-4xl py-2">Education</h2>
      <ol className="relative border-s border-border ml-4 pr-4 sm:pr-0">
        {education.map((e, i) => (
          <TimelineEntry key={`edu-${i}`} {...e} />
        ))}
      </ol>
    </section>
  );
};
