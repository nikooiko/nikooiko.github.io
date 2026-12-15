import * as React from "react";

// Time-dependent text (durations, years, the footer year) is rendered twice: first with the build
// time, so the static HTML and the first client render match, then with the visitor's clock once
// the page has mounted. No hydration mismatch, and the numbers stay right between rebuilds.

/** When this build ran (injected by gatsby-node.ts). */
export const buildTime = new Date(__BUILD_TIME__);

/** The build time during hydration, the visitor's current time after mount. */
export const useNow = (): Date => {
  const [now, setNow] = React.useState(buildTime);
  React.useEffect(() => setNow(new Date()), []);
  return now;
};
