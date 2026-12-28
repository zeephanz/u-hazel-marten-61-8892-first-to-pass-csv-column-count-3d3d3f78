// CSV column count by the brief's scanner.
//
// A double-quote toggles the in-quotes flag, except a doubled double-quote
// inside quotes is one literal quote and leaves the flag on. For counting
// field boundaries that exception changes nothing: a literal pair is two
// toggles, which net to no change, exactly like an opening quote followed
// at once by a closing one outside quotes. So the flag before any comma is
// on exactly when an odd number of double-quotes precede it in the line,
// and the commas that end fields are those in the pieces at even indexes
// when the line is split at its double-quotes. Fields = those commas + 1.
//
// Lines end at LF and nowhere else; the file ends with one trailing LF.
// Reading as latin1 keeps every byte distinct: the UTF-8 bytes of any
// other character are never 0x0A, 0x22 or 0x2C, so only the real LF,
// double-quote and comma bytes can match.
const fs = require("node:fs");
const path = require("node:path");

function countFields(line) {
  if (line === "") {
    return 1;
  }
  if (line.indexOf('"') === -1) {
    return line.split(",").length;
  }
  const pieces = line.split('"');
  let fields = 1;
  for (let i = 0; i < pieces.length; i += 2) {
    fields += pieces[i].split(",").length - 1;
  }
  return fields;
}

function main() {
  const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const names = fs.readdirSync(inputDir).filter((n) => n.endsWith(".in"));
  fs.mkdirSync(outputDir, { recursive: true });
  for (const name of names) {
    const data = fs.readFileSync(path.join(inputDir, name), "latin1");
    const lines = data.split("\n");
    if (lines.length > 0 && lines[lines.length - 1] === "") {
      lines.pop();
    }
    const answers = new Array(lines.length);
    for (let i = 0; i < lines.length; i++) {
      answers[i] = countFields(lines[i]);
    }
    const out = answers.length === 0 ? "" : answers.join("\n") + "\n";
    fs.writeFileSync(
      path.join(outputDir, name.slice(0, -3) + ".out"),
      out,
      "latin1"
    );
  }
}

main();
