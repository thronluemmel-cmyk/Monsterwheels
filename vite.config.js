import { readFileSync } from "node:fs";
const { version } = JSON.parse(
  readFileSync(new URL("./package.json", import.meta.url), "utf8"),
);
export default {
  plugins: [
    {
      name: "game-version",
      transformIndexHtml() {
        return [
          {
            tag: "meta",
            attrs: { name: "game-version", content: version },
            injectTo: "head-prepend",
          },
        ];
      },
    },
  ],
};
