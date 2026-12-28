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

## Install

Search for `alexander-demin.vscode-plm` in the Extensions view of VS Code, or run:

```bash
code --install-extension alexander-demin.vscode-plm
```

## Tests

```bash
bun install
bun test
bun run package    # builds plm.vsix
```

Releases are described in [RELEASING.md](https://github.com/begoon/vscode-plm/blob/main/RELEASING.md).

## License

MIT
