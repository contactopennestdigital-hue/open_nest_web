import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import React from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputPath = path.join(projectRoot, "dist", "index.html");
const vite = await createServer({
  root: projectRoot,
  server: { middlewareMode: true },
  appType: "custom",
});

try {
  const { default: App } = await vite.ssrLoadModule("/src/App.jsx");
  const markup = renderToString(React.createElement(App));
  const document = await readFile(outputPath, "utf8");
  const rootPlaceholder = '<div id="root"></div>';

  if (!document.includes(rootPlaceholder)) {
    throw new Error(`Could not find the app root placeholder in ${outputPath}`);
  }

  await writeFile(outputPath, document.replace(rootPlaceholder, `<div id="root">${markup}</div>`));
} finally {
  await vite.close();
}
