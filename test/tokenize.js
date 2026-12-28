import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import oniguruma from "vscode-oniguruma";
import textmate from "vscode-textmate";

const path = new URL("../syntaxes/plm.tmLanguage.json", import.meta.url).pathname;
const wasm = createRequire(import.meta.url).resolve("vscode-oniguruma/release/onig.wasm");
await oniguruma.loadWASM(new Uint8Array(readFileSync(wasm)).buffer);

const registry = new textmate.Registry({
    onigLib: Promise.resolve({
        createOnigScanner: (patterns) => new oniguruma.OnigScanner(patterns),
        createOnigString: (text) => new oniguruma.OnigString(text),
    }),
    loadGrammar: async () => textmate.parseRawGrammar(readFileSync(path, "utf8"), path),
});
const grammar = await registry.loadGrammar("source.plm");

// All tokens as { text, scopes, line, col }; `line` and `col` count from 1.
export function tokenize(source) {
    const found = [];
    let state = textmate.INITIAL;
    source.split(/\r?\n/).forEach((text, i) => {
        const result = grammar.tokenizeLine(text, state);
        state = result.ruleStack;
        for (const t of result.tokens) {
            found.push({ text: text.slice(t.startIndex, t.endIndex), scopes: t.scopes.slice(1), line: i + 1, col: t.startIndex + 1 });
        }
    });
    return found;
}
