// Runs test/e2e/suite.cjs in a downloaded VS Code, oldest supported and stable.
import { readFileSync } from "node:fs";
import path from "node:path";

import { runTests } from "@vscode/test-electron";

const root = path.resolve(import.meta.dirname, "../..");
const manifest =
  /** @type {{ engines: { vscode: string } }} */
  (JSON.parse(readFileSync(path.join(root, "package.json"), "utf8")));

const versions = [manifest.engines.vscode.replace("^", ""), "stable"];

await Promise.all(
  versions.map((version) =>
    runTests({
      extensionDevelopmentPath: root,
      extensionTestsEnv: { UNLIT_VSCODE: version },
      extensionTestsPath: path.join(root, "test/e2e/suite.cjs"),
      launchArgs: [
        "--disable-extensions",
        "--disable-workspace-trust",
        `--user-data-dir=${path.join(root, ".vscode-test", `user-data-${version}`)}`,
      ],
      version,
    }),
  ),
);
