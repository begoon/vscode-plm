import { expect, test } from "bun:test";
import { tokenize } from "./tokenize.js";

// The innermost scope of each piece of text, without ".plm"; "" for plain text.
function scopes(source) {
    return tokenize(source)
        .filter((t) => t.text.trim() !== "")
        .map((t) => [t.text.trim(), (t.scopes.at(-1) ?? "").replace(/\.plm$/, "")]);
}
const scopeOf = (source, text) => scopes(source).find(([t]) => t === text)?.[1];

test("procedure", () => {
    expect(scopes("PUT$CH: PROCEDURE (C) PUBLIC;")).toEqual([
        ["PUT$CH", "entity.name.function"],
        [":", "punctuation.separator.label"],
        ["PROCEDURE", "storage.type.function"],
        ["(C)", ""],
        ["PUBLIC", "storage.modifier"],
        [";", ""],
    ]);
});

test("keywords in any case", () => {
    for (const word of ["do", "Do", "DO"]) expect(scopeOf(`${word} while x;`, word)).toBe("keyword.control");
});

test("keywords inside names are plain", () => {
    for (const name of ["END$IF", "DO$IT", "MY$CALL", "BYTES", "LOW$BYTE"]) {
        expect(scopes(`X = ${name};`).at(-1)).toEqual([`${name};`, ""]);
    }
});

test("structure members are plain", () => {
    expect(scopes("X = NODE.DATA;").at(-1)).toEqual(["NODE.DATA;", ""]);
});

test("labels and embedded assignments", () => {
    expect(scopeOf("AGAIN: X = 1;", "AGAIN")).toBe("entity.name.label");
    expect(scopeOf("IF (X := Y) THEN;", ":=")).toBe("keyword.operator");
});

test("LITERALLY, also over two lines", () => {
    expect(scopeOf("DECLARE CR LITERALLY '0DH';", "CR")).toBe("entity.name.constant");
    expect(scopeOf("DECLARE CR LIT '0DH';", "LIT")).toBe("storage.modifier");
    expect(scopeOf("DECLARE FCB LITERALLY\n  '5CH';", "5CH")).toBe("string.quoted.single");
});

test("numbers", () => {
    const kinds = { "0F809H": "hexadecimal", "17Q": "octal", "17O": "octal", "1010$0101B": "binary", "10": "decimal", "10D": "decimal", "0BH": "hexadecimal" };
    for (const [text, kind] of Object.entries(kinds)) {
        expect(scopeOf(`X = ${text};`, text)).toBe(`constant.numeric.integer.${kind}`);
    }
    expect(scopeOf("R = 1.5E-3;", "1.5E-3")).toBe("constant.numeric.float");
});

test("strings", () => {
    expect(scopeOf("X = 'IT''S';", "''")).toBe("constant.character.escape");
    expect(scopeOf("CALL P(.('A /* B')); X = 1;", "1")).toBe("constant.numeric.integer.decimal");
});

test("comments over several lines", () => {
    expect(scopeOf("/* it's\n DO */ END;", "END")).toBe("keyword.control");
    expect(scopeOf("/* it's\n DO */ DO;", "it's")).toBe("comment.block");
});

test("calls and built-ins", () => {
    expect(scopeOf("CALL PRINT(1);", "PRINT")).toBe("entity.name.function");
    expect(scopeOf("CALL MOVE(1, .A, .B);", "MOVE")).toBe("support.function");
    expect(scopeOf("X = SHL(Y, 2);", "SHL")).toBe("support.function");
    expect(scopeOf("STACKPTR = X;", "STACKPTR")).toBe("support.variable");
});

test("control lines", () => {
    expect(scopeOf("$INCLUDE (:F1:FCB.LIT)", ":F1:FCB.LIT")).toBe("string.unquoted.include");
    expect(scopeOf("$IF DEBUG", "$IF")).toBe("keyword.control.directive.conditional");
    expect(scopeOf("$Q=1\nDO;", "DO")).toBe("keyword.control");
    expect(scopeOf("$TITLE ('DON')\nDO;", "DO")).toBe("keyword.control");
});
