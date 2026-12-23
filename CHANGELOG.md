# Unreleased

### Bug Fixes

* **esm:** `import { init, configure, reset } from "handlebars-i18n"` and `import * as HandlebarsI18n from "handlebars-i18n"` now work in Node.js ES modules, as the type definitions declare. Previously they compiled with TypeScript under `module: "nodenext"`, but failed at runtime with `Named export 'init' not found` or `HandlebarsI18n.init is not a function` ([#113](https://github.com/aller-couleur/handlebars-i18n/issues/113))

# [1.13.0](https://github.com/aller-couleur/handlebars-i18n/compare/v1.12.0...v1.13.0) (2026-12-23)

### Bug Fixes

* **deps:** `i18next` moved from `dependencies` to `peerDependencies` with range `^26.5.11 || ^27.0.0`. Projects on i18next 27 no longer get a second, nested copy of i18next 26, which broke the types of `init()` (TS2345) and could bind the helpers to a different i18next instance than the project's own ([#121](https://github.com/aller-couleur/handlebars-i18n/issues/121))
* **deps:** `handlebars` moved from `dependencies` to `peerDependencies` with range `^4.7.10`. Projects with a handlebars version below 4.7.10 pinned no longer get a second, nested copy, on which `HandlebarsI18n.init()` (without arguments) registered the helpers, so templates failed with `Missing helper: "__"`, and whose global `Handlebars` type declarations conflicted with the project's own (TS6200)
* **intl:** in Node.js, the helpers now use the built-in `Intl` instead of the `intl` polyfill package, which is removed from `dependencies` and `peerDependencies`. `require("intl")` always returned the polyfill, even where Node.js has a built-in `Intl`, so `NumberFormat` options from the type definitions were ignored (`notation`, `signDisplay`, `roundingMode`, …) or threw (`style: "unit"`), and `"2-digit"` date parts and the AM/PM marker were dropped

### Notes

* npm 7+ and pnpm install the peer dependencies automatically; with Yarn, add `handlebars` and `i18next` to your project's dependencies.
* With handlebars pinned below 4.7.10, npm now stops the install with `ERESOLVE` instead of installing a second copy. Upgrade handlebars to 4.7.10 or later (a patch release with security fixes).
* i18next 27 requires Node.js 22 or later. On older Node.js versions, keep using i18next 26.
* With i18next 27, a `/` in an interpolated value is no longer escaped as `&#x2F;`. This is i18next's own default and follows the i18next version installed in your project.
* `compatibilityJSON` was removed from the examples and the readme: i18next 27 no longer accepts it, and in i18next 26 it already had no effect.
* With the built-in `Intl`, output in Node.js can change for templates that relied on the polyfill's formatting. For example, `{{_date "[1995,11,1]" year="2-digit" month="2-digit" day="2-digit"}}` now gives `12/01/95` (was `12/1/95`), times include `AM`/`PM` in English, and `_dateRange` collapses shared parts (`January 10 – 12`). Built-in `formatRange` separates the dash with thin spaces (U+2009).
* `_dateRel` and `_dateDiff` no longer throw for an unknown but well-formed language code. Like all other helpers, they fall back to the default locale. Malformed codes (such as `en_US`) throw a `RangeError`. For invalid dates and numbers, the helpers now throw the built-in `RangeError` instead of the polyfill's error messages.

# [1.12.0](https://github.com/aller-couleur/handlebars-i18n/compare/v1.11.1...v1.12.0) (2026-12-01)

### Features

* new helper `_percent` for formatting fractions as percentages (`{{_percent 0.157 maximumFractionDigits=1}}`), with its own `PercentFormat` configuration in `configure()` and in the TypeScript types

### Bug Fixes

* `_dateAdd` accepts the offset as a numeric string (e.g. `"3"` from JSON or query strings), like `count` in `__`

## [1.11.1](https://github.com/aller-couleur/handlebars-i18n/compare/v1.11.0...v1.11.1) (2026-12-01)

No changes to the library code; development dependencies only.

# [1.11.0](https://github.com/aller-couleur/handlebars-i18n/compare/v1.10.10...v1.11.0) (2026-11-25)

### Features

* new helper `__fallback`: translates a key and falls back to another key (`fallbackKey`) or a literal text (`fallbackText`) when the key does not exist
* new helper `_dateRange`: formats a date range with `Intl.DateTimeFormat.formatRange`, or joins both dates with a custom separator
* new helpers `isFuture` and `isPast`: compare a date with the current date or a second date

### Bug Fixes

* **types:** the custom format name (fourth argument of `configure()`) is optional

## [1.10.10](https://github.com/aller-couleur/handlebars-i18n/compare/v1.10.9...v1.10.10) (2026-10-26)

### Bug Fixes

* `__` resolves plurals when `count` is given as a numeric string (e.g. `count="3"`); i18next only applies plural rules to numbers
* **deps:** i18next `^26.5.11`

## [1.10.9](https://github.com/aller-couleur/handlebars-i18n/compare/v1.10.8...v1.10.9) (2026-10-25)

### Bug Fixes

* **deps:** handlebars `^4.7.10` (security fixes in handlebars 4.7.9 and 4.7.10), i18next `^26.5.10`, relative-time-format `^1.1.12`
* the readme states Node.js 18 as the minimum version (previously 14)

## [1.10.8](https://github.com/aller-couleur/handlebars-i18n/compare/v1.10.7...v1.10.8) (2026-07-07)

No changes to the library code; development dependencies only.

## [1.10.7](https://github.com/aller-couleur/handlebars-i18n/compare/v1.10.6...v1.10.7) (2026-06-07)

### Dependencies

* **i18next 26:** the dependency moved from `^25.8.3` to `^26.3.1` (new major version)

## [1.10.6](https://github.com/aller-couleur/handlebars-i18n/compare/v1.10.5...v1.10.6) (2026-05-16)

No changes to the library code; documentation and development dependencies only.

## [1.10.5](https://github.com/aller-couleur/handlebars-i18n/compare/v1.10.4...v1.10.5) (2026-03-29)

No changes to the library code; documentation and lockfile updates only.

## [1.10.4](https://github.com/aller-couleur/handlebars-i18n/compare/v1.10.3...v1.10.4) (2026-03-06)

No changes to the library code; documentation and development dependencies only.

## [1.10.3](https://github.com/aller-couleur/handlebars-i18n/compare/v1.10.2...v1.10.3) (2026-02-05)

### Bug Fixes

* **deps:** i18next `^25.8.3`

## [1.10.2](https://github.com/aller-couleur/handlebars-i18n/compare/v1.10.1...v1.10.2) (2025-12-28)

### Bug Fixes

* `package.json` declares the type definitions explicitly (`"types": "dist/handlebars-i18n.d.ts"`)
* **deps:** i18next `^25.7.3`

## [1.10.1](https://github.com/aller-couleur/handlebars-i18n/compare/v1.10.0...v1.10.1) (2025-12-06)

### Dependencies

* **i18next 25:** the dependency moved from `^21.10.0` to `^25.7.1` (four major versions)

# [1.10.0](https://github.com/aller-couleur/handlebars-i18n/compare/v1.9.0...v1.10.0) (2025-10-10)

### Features

* new helper `keyExists`: checks whether a translation key exists (`{{#if (keyExists "myKey")}}`)

# [1.9.0](https://github.com/aller-couleur/handlebars-i18n/compare/v1.8.3...v1.9.0) (2025-09-25)

### Features

* `__` returns objects and arrays from the translations (`returnObjects: true`), so they can be used with `{{#each}}`; this also avoids i18next's "returned an object instead of string" error

## [1.8.3](https://github.com/aller-couleur/handlebars-i18n/compare/v1.8.2...v1.8.3) (2025-09-18)

### Bug Fixes

* **deps:** handlebars and i18next are no longer listed as peer dependencies in addition to dependencies; handlebars `^4.7.8`, i18next `^21.10.0`, relative-time-format `^1.1.11`

## [1.8.2](https://github.com/aller-couleur/handlebars-i18n/compare/v1.8.1...v1.8.2) (2025-08-10)

No changes to the library code; documentation and lockfile updates only.

## [1.8.1](https://github.com/aller-couleur/handlebars-i18n/compare/v1.8.0...v1.8.1) (2024-11-13)

No changes to the library code; documentation only.

# [1.8.0](https://github.com/aller-couleur/handlebars-i18n/compare/v1.7.1...v1.8.0) (2024-09-03)

### Features

* new helper `_dateAdd`: adds an offset in a given unit (second to year) to a date and formats the result

## [1.7.1](https://github.com/aller-couleur/handlebars-i18n/compare/v1.7.0...v1.7.1) (2024-08-14)

### Bug Fixes

* `_dateDiff`: the second date is optional and defaults to now; an invalid first date logs an error and returns `null`
* **types:** `RelativeTimeFormat` options accept `timeZone` and the unit `quarter`

# [1.7.0](https://github.com/aller-couleur/handlebars-i18n/compare/v1.6.4...v1.7.0) (2024-05-29)

### Features

* new helper `_dateRel`: formats a relative time (`{{_dateRel 7 unit="hour"}}` → "in 7 hours")
* new helper `_dateDiff`: outputs the difference between two dates in a given unit
* `configure()` accepts `RelativeTimeFormat` options
* **types:** all `Intl.NumberFormat` options for `NumberFormat` and `PriceFormat`
* **deps:** added relative-time-format as a fallback where `Intl.RelativeTimeFormat` is unavailable

## [1.6.4](https://github.com/aller-couleur/handlebars-i18n/compare/v1.6.3...v1.6.4) (2024-01-04)

No changes to the library code; documentation and package metadata only.

## [1.6.3](https://github.com/aller-couleur/handlebars-i18n/compare/v1.6.2...v1.6.3) (2023-10-20)

No changes to the library code; documentation and development dependencies only.

## [1.6.2](https://github.com/aller-couleur/handlebars-i18n/compare/v1.6.1...v1.6.2) (2023-09-05)

No changes to the library code; documentation only, including a note on the ES6 import syntax ([#60](https://github.com/aller-couleur/handlebars-i18n/pull/60)).

## [1.6.1](https://github.com/aller-couleur/handlebars-i18n/compare/v1.6.0...v1.6.1) (2023-02-26)

### Bug Fixes

* **types:** `init()` types its second argument as i18next's `i18n` instance type
* the repository moved to [aller-couleur/handlebars-i18n](https://github.com/aller-couleur/handlebars-i18n)

# [1.6.0](https://github.com/aller-couleur/handlebars-i18n/compare/1.5.1...v1.6.0) (2023-02-18)

### Features

* **types:** TypeScript type definitions (`dist/handlebars-i18n.d.ts`) and a TypeScript example ([#54](https://github.com/aller-couleur/handlebars-i18n/pull/54))

## [1.5.1](https://github.com/fwalzel/handlebars-i18n/compare/1.5.0...1.5.1) (2022-10-19)

### Bug Fixes

* **release:** added compatibilityJSON: 'v2' param to example files ([e07b8d8](https://github.com/fwalzel/handlebars-i18n/commit/e07b8d8cfe51035dc2ab1a3cc5dd5e8e2b57ca67))

# [1.5.0](https://github.com/fwalzel/handlebars-i18n/compare/1.4.2...1.5.0) (2022-10-13)

### Features

* init with second argument ready, compressed handlebars-i18n.min.js ([ea9e13b](https://github.com/fwalzel/handlebars-i18n/commit/ea9e13bc655e54d6000d437793a88fc555beb2a2))
* **release:** init with second argument ready, compressed handlebars-i18n.min.js ([249a703](https://github.com/fwalzel/handlebars-i18n/commit/249a70334fe04cf1f036b50f70bdb64d662e8f42))

## [1.4.2](https://github.com/fwalzel/handlebars-i18n/compare/1.4.1...1.4.2) (2022-07-21)

### Bug Fixes

* **release:** schedule release ([c251427](https://github.com/fwalzel/handlebars-i18n/commit/c251427819f31c407974622d4ed7a49dafa76e25))

## [1.4.1](https://github.com/fwalzel/handlebars-i18n/compare/1.4.0...1.4.1) (2022-03-31)

### Bug Fixes

* code quality badge in readme.md, unstashing falsely included .idea folder ([650b6c8](https://github.com/fwalzel/handlebars-i18n/commit/650b6c81ae796ad56c3ac59310273f4cf154e2c0))

# [1.4.0](https://github.com/fwalzel/handlebars-i18n/compare/1.3.1...1.4.0) (2022-03-22)

### Features

* **deps:** upgrade gulp-uglify-es to v3 ([9c918a5](https://github.com/fwalzel/handlebars-i18n/commit/9c918a5b2bb9d6575c106abff5b57922e208f9ac))
* **deps:** upgrade mocha to v9 ([2de5e75](https://github.com/fwalzel/handlebars-i18n/commit/2de5e75862467e32a2f5ce65ba520520844d3b53))

## [1.3.1](https://github.com/fwalzel/handlebars-i18n/compare/1.3.0...1.3.1) (2021-09-22)

### Bug Fixes

* typo in readme.md ([41f554a](https://github.com/fwalzel/handlebars-i18n/commit/41f554a4aa1ed83b63a458dc1ef84b5692733d8b))

# [1.3.0](https://github.com/fwalzel/handlebars-i18n/compare/1.2.1...1.3.0) (2021-09-17)

### Bug Fixes

* it() in line 72 in handlebars-i18n.test.mjs ([88049f9](https://github.com/fwalzel/handlebars-i18n/commit/88049f94c7dbf72ee58b713e0a3ab494a4cde28f))
* **release:** schedule release ([052f0e1](https://github.com/fwalzel/handlebars-i18n/commit/052f0e1e5cbae779060fe45c604fc97bf0b1c34f))

### Features

* compressed .min file ([ce8e28c](https://github.com/fwalzel/handlebars-i18n/commit/ce8e28cddbec9ee8e0e3188fbe24ff404eb8a63f))

## [1.2.1](https://github.com/fwalzel/handlebars-i18n/compare/1.2.0...1.2.1) (2021-05-28)

### Bug Fixes

* **release:** schedule release ([9e3aa53](https://github.com/fwalzel/handlebars-i18n/commit/9e3aa534a83466c242525c76a802d2b6d9d14623))

# [1.2.0](https://github.com/fwalzel/handlebars-i18n/compare/1.1.5...1.2.0) (2021-04-29)

### Features

* **semantic-release:** implement automatic releases ([fb88190](https://github.com/fwalzel/handlebars-i18n/commit/fb88190724aac1ea426caec533bed1dabc59d247))

### Notes

* No changes to the library code since 1.1.2.
* The first automated release run also published a version 1.0.0, which was removed from npm shortly afterwards and cannot be installed.

## [1.1.5](https://github.com/aller-couleur/handlebars-i18n/compare/40be801...1.1.5) (2021-04-22)

### Dependencies

* i18next `^20.2.1`; i18next 19 is no longer supported ([#22](https://github.com/aller-couleur/handlebars-i18n/pull/22))

## [1.1.4](https://github.com/aller-couleur/handlebars-i18n/compare/72cbdb3...40be801) (2021-04-19)

### Dependencies

* i18next 20 is supported: `dependencies` allow `^19.8.4 || ^20.2.1`, `peerDependencies` require `^20.2.1`

## [1.1.3](https://github.com/aller-couleur/handlebars-i18n/compare/18cff9c...72cbdb3) (2021-04-14)

No changes to the library code; development dependencies pinned and automated dependency updates set up.

## [1.1.2](https://github.com/aller-couleur/handlebars-i18n/compare/8aff4aa...18cff9c) (2021-03-04)

No changes to the library code; documentation and package keywords only.

## [1.1.1](https://github.com/aller-couleur/handlebars-i18n/compare/d21a44e...8aff4aa) (2021-02-25)

No changes; 1.1.0 republished under a new version number.

# [1.1.0](https://github.com/aller-couleur/handlebars-i18n/compare/4acbc78...d21a44e) (2021-02-25)

### Features

* custom formats: `configure()` takes an optional fourth argument that names a format, which templates select with `format="name"` (e.g. `{{_date myDate format="my-format"}}`)
* new method `reset()`, which restores the default configuration
* options are looked up in this order: options given in the template, the custom format, the configuration for the current language, the configuration for `"all"`

### BREAKING CHANGES

* renamed from handlebars-i18next to handlebars-i18n: the files are now `dist/handlebars-i18n.js` and `dist/handlebars-i18n.min.js`, and the browser global is `HandlebarsI18n` (was `HandlebarsI18next`)

### Dependencies

* i18next `^19.8.4` (was `^17.3.0`)
* handlebars, i18next and intl are additionally listed as peer dependencies ([#3](https://github.com/aller-couleur/handlebars-i18n/pull/3))

### Notes

* Versions 1.0.2 and 1.0.3 were set in the repository but never published.

## [1.0.1](https://www.npmjs.com/package/handlebars-i18n/v/1.0.1) (2020-06-02)

First release on npm.

### Features

* helpers `__` (translation with i18next, options as hash arguments), `_locale`, `localeIs`, `_date`, `_num` and `_price`
* `configure()` sets `DateTimeFormat`, `NumberFormat` and `PriceFormat` options per language or for `"all"` languages
* runs in Node.js (CommonJS), with AMD, and in the browser (global `HandlebarsI18next`); includes a minified build
