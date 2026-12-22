import { Link } from "gatsby";
import { careerStart, yearsOfExperience } from "@/lib/career";
import { useNow } from "@/lib/now";
import * as React from "react";

// The introduction. One text for the Home page and the CV, so they can't drift apart.
export const Summary: React.FC<{ className?: string }> = ({ className }) => {
  const now = useNow();
  return (
    <p className={className}>
      I'm a software engineer and engineering leader with{" "}
      {/* Computed from the experience dates; check.mjs verifies it. */}
      <span data-career-start={careerStart.toISOString().slice(0, 10)}>
        {`${yearsOfExperience(now)}+ years`}
      </span>{" "}
      building scalable backend systems, distributed platforms and the teams
      behind them. What drives me is turning ideas into real products, at work
      and at{" "}
      <Link to="/projects/#studio" className="underline hover:text-primary">
        DTP Tech Studio
      </Link>
      , the independent games studio I founded.
    </p>
  );
};
