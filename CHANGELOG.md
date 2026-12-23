# [1.13.0](https://github.com/aller-couleur/handlebars-i18n/compare/1.12.0...1.13.0) (unreleased)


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
