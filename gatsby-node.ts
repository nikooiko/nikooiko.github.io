import type { GatsbyNode } from "gatsby";
import * as path from "path";

// One timestamp for every webpack stage, so the HTML and the browser bundle agree (src/lib/now.ts).
const BUILD_TIME = Date.now();

export const onCreateWebpackConfig: GatsbyNode["onCreateWebpackConfig"] = ({
  actions,
  plugins,
}) => {
  actions.setWebpackConfig({
    plugins: [plugins.define({ __BUILD_TIME__: JSON.stringify(BUILD_TIME) })],
    resolve: {
      alias: {
        "@/components": path.resolve(__dirname, "src/components"),
        "@/lib": path.resolve(__dirname, "src/lib"),
        "@/data": path.resolve(__dirname, "src/data"),
      },
    },
  });
};
