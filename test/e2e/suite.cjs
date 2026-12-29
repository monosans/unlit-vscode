// Applies every theme and checks its colors against the ones VS Code knows.
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const process = require("node:process");

const vscode = require("vscode");

const root = path.resolve(__dirname, "../..");
const { contributes } = JSON.parse(readFileSync(path.join(root, "package.json"), "utf8"));

async function apply(label) {
  const applied = new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(`${label} was not applied`)), 30_000);
    vscode.window.onDidChangeActiveColorTheme(() => {
      clearTimeout(timer);
      resolve();
    });
  });
  await vscode.workspace
    .getConfiguration("workbench")
    .update("colorTheme", label, vscode.ConfigurationTarget.Global);
  await applied;
  assert.equal(vscode.window.activeColorTheme.kind, vscode.ColorThemeKind.Dark);
  console.log(`ok   ${label} applies`);
}

async function knownColors() {
  const schema = await vscode.workspace.openTextDocument(
    vscode.Uri.parse("vscode://schemas/workbench-colors"),
  );
  return new Set(Object.keys(JSON.parse(schema.getText()).properties));
}

exports.run = async function run() {
  const known = await knownColors();
  assert.ok(known.size > 500, `the schema lists only ${known.size} colors`);
  for (const theme of contributes.themes) {
    await apply(theme.label);
    // An older VS Code ignores the colors that came after it.
    if (process.env.UNLIT_VSCODE === "stable") {
      const { colors } = JSON.parse(readFileSync(path.join(root, theme.path), "utf8"));
      const unknown = Object.keys(colors).filter((key) => !known.has(key));
      assert.deepEqual(unknown, [], `${theme.label} sets colors VS Code doesn't have`);
      console.log(`ok   ${theme.label} sets only colors VS Code has`);
    }
  }
};
