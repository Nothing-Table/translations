# Contributing a translation

Thank you for helping. Fixing one string is as welcome as translating a whole file.

## The files

```
app/en.json      the desktop app's strings in English (the source, don't edit here)
app/<lang>.json  the app in one language: flat, "key": "text"
web/en.json      the website's strings in English (the source, don't edit here)
web/<lang>.json  the website in one language: nested like web/en.json
```

Languages: `de` German, `es` Spanish (Spain), `fr` French, `it` Italian, `ja` Japanese, `ko` Korean,
`pl` Polish, `pt-BR` Portuguese (Brazil), `ru` Russian, `zh-CN` Simplified Chinese. English and
Turkish are maintained in the product's own repositories. To propose a new language, open an issue.

A key you leave out shows in English, so a file can be partial. Never leave a text empty.

## Steps

1. Fork this repository and edit `app/<lang>.json` or `web/<lang>.json`, or edit a file in GitHub's
   web editor, which forks for you.
2. Run `node scripts/check.mjs` (Node 20 or later, no install needed). It must end without problems;
   it also prints how complete each file is.
3. Open a pull request. Say which language and what you changed. If you changed wording that was
   already there, say why in a sentence: another native speaker may have chosen it on purpose.

When English changes, the product's maintainers update `en.json` here. Keys that disappeared are
removed from every language; new keys show in English until someone translates them.

## Rules for every language

- **Placeholders stay as they are.** `{name}`, `{n}`, `{count}` and the like are filled in by the
  app. Keep the name inside the braces exactly; move it wherever your grammar needs it.
- **Plurals (app only).** English has `base.one` and `base.other`. Translate both; if your language
  needs more forms (`few` and `many` in Polish and Russian), add `base.few` and `base.many` next to
  them. Japanese, Korean and Chinese only ever use `base.other`, so `base.one` may simply repeat it.
  The categories are CLDR's, as `Intl.PluralRules` gives them. A plural form may leave out `{n}`
  (for example "one connection" written out).
- **Never translate:** NothingTable, nothingtable, `.nothingtable` (the file type), Pro, PostgreSQL,
  MySQL, MariaDB, SQLite, Cloudflare D1, Redis, SQL and SQL keywords (`SELECT`, `INSERT`, `UPDATE`,
  `DELETE`, `WHERE`, `ORDER BY`, `LIMIT`, `DROP`, `TRUNCATE`, `ALTER TABLE`, `NULL`, `DEFAULT`,
  `AUTO_INCREMENT`, …), Redis commands (`MONITOR`, `SCAN`, …), CSV, JSON, SSH, SSL, TLS, URL, API,
  Raycast, Paddle, macOS, Windows, Touch ID, keyboard shortcuts (`⌘K`, `Ctrl+K`).
- **Use the system's words.** Where macOS or Windows already has a translation for something (Cancel,
  OK, Settings, Keychain, Finder, File, Edit, View, Window, Help, Undo, Copy, Paste…), use the one
  the system uses in your language, so the app feels native next to other apps.
- **Short and plain.** These are labels, buttons and short messages in a small window. Prefer the
  shortest natural wording. Keep the ellipsis `…` on menu items and buttons that open a dialog.
- **Same meaning, not same words.** Translate what the text says to someone using the app; don't
  copy English word order or punctuation if your language reads better otherwise.
- **Database terms:** use the terms that developers in your language actually use (table, column,
  row, index, primary key, foreign key, query, schema, transaction, cursor). If most developers in
  your language say the English word, use it.

## What the keys are (app)

The desktop app is a database client for macOS and Windows: a connection list, then one window per
connection with tables, a data grid, a SQL editor, table design, import and export, a Redis browser,
a server monitor, and end-to-end encrypted sync of connections between devices.

| Prefix | Where it shows |
|---|---|
| `macmenu.*` | The macOS menu bar. Use your language's macOS menu names; English uses Title Case here |
| `appmenu.*` | The Windows menu bar (File, Edit, View, Tools, Window, Help) and its items |
| `manager.*`, `group.*`, `conn.*` | The connection list window |
| `form.*`, `field.*`, `hint.*`, `test.*`, `hostKey.*` | The connection form: fields, help texts, testing a connection, SSH host keys |
| `ws.*`, `tabs.*`, `side.*`, `status.*` | A connection window: tabs, the sidebar, the status bar |
| `grid.*`, `panel.*`, `filter.*`, `commit.*`, `review.*` | The data grid, the row panel, filters, saving edits |
| `query.*`, `saved.*`, `palette.*` | The SQL editor, saved queries, the command palette (⌘K) |
| `design.*`, `structure.*` | Table design and the Structure tab |
| `export.*`, `import.*`, `transfer.*`, `tools.*` | Export, import, data transfer and the Tools menu |
| `redis.*` | The Redis browser |
| `monitor.*` | The Server Monitor window |
| `sync.*` | Connection sync between devices |
| `license.*`, `activate.*`, `plan.*`, `update.*` | License, activation, Free/Pro, app updates |
| `safe.*`, `confirm.*`, `dropdb.*`, `newdb.*`, `dbpick.*` | Safe mode, confirmations, databases |

## Style per language

These are the current choices. To change one, open an issue first so the whole file stays consistent.

| Language | Addressing the user |
|---|---|
| German | `Sie`; nouns for labels ("Verbindung testen", not "Teste Verbindung") |
| Spanish | `tú`, Spain Spanish |
| French | `vous`; a non-breaking space before `: ; ! ?` |
| Italian | `tu` |
| Japanese | です/ます in sentences, nouns for labels; full-width punctuation in sentences |
| Korean | 합니다/하세요 style; nouns for labels |
| Polish | impersonal forms where natural, otherwise `ty` |
| Portuguese (Brazil) | `você` |
| Russian | `вы` (lowercase); infinitive for buttons ("Сохранить") |
| Simplified Chinese | avoid pronouns where possible; full-width punctuation in sentences |

## License

By contributing, you agree that your contribution is published under this repository's license
(MIT) and may be used in NothingTable's apps and website.
