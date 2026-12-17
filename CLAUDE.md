# Quote to Message (ernestdefoe/quote-to-message)

Flarum 2 extension, id `ernestdefoe-quote-to-message`, namespace `ErnestDefoe\QuoteToMessage\`.
Keep that exact case (capital D) in every psr-4 prefix and `namespace` line: listeners, container bindings and
Composer prefixes match class names letter for letter, and the CI's standards job fails `Ernestdefoe\`.

## What this extension is

A "Quote in a message" item in each post's menu (PostControls.userControls) opens flarum/messages'
own MessageComposer with the post quoted (`> ` lines + "{name} wrote this in {url}"). Asked for by Ben
(@93ben, Discord 2026-12-15, phpBB-style quote to PM); Ernest chose a standalone extension over adding
it to Group Messages (abandoned at 2.1), 2026-12-17.

- Hard-requires flarum/messages. No tables, no endpoints: the message is saved by flarum/messages.
- `canQuoteToMessage` (forum attribute) = our permission `ernestdefoe-quote-to-message.use` (Members by
  default) AND flarum/messages' `sendAnyMessage`.
- Recipients are chosen in the composer: core 2.0 allows one (`maxItems: 1`), 2.1 several.
- Whole-post quote text (`js/src/forum/quote.ts`) is an ALLOW-LIST of elements; class-less DIV/SPAN
  only, so spoilers and other extensions' hidden blocks never travel. A selection inside the post is
  quoted as chosen.

## Traps
- 🚨 PostControls is a plain object: `extend('flarum/forum/utils/PostControls', ...)` by module path
  extends a prototype and silently adds nothing. Import it and extend the object.
- 🚨 Core 2.0.2's `asyncModuleImport` sets `m.default ??= m` on every class it loads, so once
  ComposerBody has a static `default`, MessageComposer INHERITS it and `.default` is ComposerBody
  (the composer throws "reading 'bind'"). Use the loaded class itself (`messageComposer()` in index.tsx).

## First steps after generating

1. Check the names: `extra.flarum-extension.title` in composer.json and the README heading come from the
   repo name (a hyphenated name gives "Quote-To-Message"); fix the wording, description, icon and category.
2. `composer install`
3. `cd js && npm ci && npm run build`, then commit `js/dist`. The template's dist was built under the
   template's own id, so CI's "committed js/dist must equal a fresh build" check fails until you do.
4. Push. CI runs on git.ernestdefoe.online: `fj status`, `fj wait`, `fj log <repo> "<job name>"`.

## Workflow

- Work on a branch, push to Forgejo (origin); CI runs every lane (style, standards, PHPStan 8.3-8.5,
  MySQL, MariaDB, PostgreSQL, SQLite with and without a prefix, the JS build). Never open a PR; commit
  subjects `feat:` / `fix:`.
- Run the checks locally first: `composer test:unit`, `DB_DRIVER=sqlite composer test:setup && composer test:integration`
  (confirm the driver in `vendor/flarum/testing/src/integration/tmp/config.php`), `composer analyse:phpstan`,
  and in `js/`: `npm run check-typings && npm run format-check && npm run build`.
- Every new list endpoint gets a query-count test (`ErnestDefoe\FlarumDevKit\AssertsQueryCount`, see
  `tests/integration/api/ItemsQueryCountTest.php`): 1 vs 20 items, guest and admin.
- `screens.json` lists the pages the screenshot matrix captures; add every new page.
- Before the first release: the `ship-check` skill (N+1 pass, lean pass, security audit, the
  all-enabled dev check) and `pre-floxum`.
- Rules and traps: `~/claude-memory/rules.md` (UI checklist, server traps, shipping steps).
