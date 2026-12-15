import { experience } from "@/components/about/ExperienceSection";

// Numbers that depend on time are computed from the experience dates, never typed by hand
// (AGENTS.md, "Dates and numbers"). The dates themselves never change.

/** Start of the first professional role (internships excluded): Software Engineer, Sep 2016. */
export const careerStart = new Date(
  Math.min(
    ...experience
      .flatMap((e) => e.history)
      .filter((h) => !/intern/i.test(h.as))
      .map((h) => h.start.getTime()),
  ),
);

/** Completed years since the career start, e.g. 10 in December 2026. */
export const yearsOfExperience = (now: Date = new Date()) => {
  let years = now.getUTCFullYear() - careerStart.getUTCFullYear();
  const anniversary = new Date(careerStart);
  anniversary.setUTCFullYear(now.getUTCFullYear());
  if (now < anniversary) years -= 1;
  return years;
};
