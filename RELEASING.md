# Releasing

The **publish** workflow (`.github/workflows/publish.yml`) publishes the
extension to the Visual Studio Marketplace as `alexander-demin.vscode-plm`,
with trusted publishing. No token is involved.

1. Set the version in `package.json` and describe it in `CHANGELOG.md`.
2. Commit as `chore(release): X.Y.Z` and push `main`.
3. Optionally try the package: `gh workflow run publish.yml` is a dry run
   that attaches the `.vsix` to the run.
4. Publish:

   ```sh
   gh workflow run publish.yml -f publish=true
   ```

A published version cannot be replaced; release a new one instead.

## One-time setup

On <https://marketplace.visualstudio.com/manage/publishers/alexander-demin>
select **Trusted Publishing**, expand **Create** and enter:

| Field | Value |
| --- | --- |
| Policy name | `vscode-plm` |
| Repository owner | `begoon` |
| Repository | `vscode-plm` |
| Workflow | `publish.yml` |
| Environment | leave empty |

If the workflow cannot get a Marketplace token, compare these values first.
