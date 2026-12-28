# PL/M syntax highlighting

A TextMate grammar for PL/M, the language Intel made for the 8080 and the 8086,
packed as a VS Code extension.

- Scope: `source.plm`, in [`syntaxes/plm.tmLanguage.json`](syntaxes/plm.tmLanguage.json).
- Files: `.plm`.
- Covers PL/M-80, the common additions of PL/M-86 (`DWORD`, `POINTER`, `MOVB`, ...)
  and `REGS(...)` of the [plm80](https://github.com/begoon/plm80) compiler.
- Knows control lines (`$INCLUDE`, `$IF`), `$` inside names and numbers,
  radix suffixes (`0F809H`, `17Q`, `1010$0101B`) and `LITERALLY`.

```
DECLARE CR LITERALLY '0DH';

PUTC: PROCEDURE (CH) EXTERNAL;
    DECLARE CH BYTE;
END PUTC;

CALL PUTC(CR);
```

## Try it in VS Code

The extension is not in the Marketplace. Clone the repository into the
extensions folder and restart VS Code:

```bash
git clone https://github.com/begoon/vscode-plm ~/.vscode/extensions/begoon.vscode-plm
```

## Tests

```bash
bun install
bun test
```

## License

MIT
