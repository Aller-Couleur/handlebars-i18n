# handlebars-i18n

`handlebars-i18n` adds the translation features of [i18next](https://www.i18next.com/)
to [handlebars.js](https://handlebarsjs.com/). It also provides **date**, **number**, and **currency formatting**
via [Intl](https://developer.mozilla.org/de/docs/Web/JavaScript/Reference/Global_Objects/Intl). Use as node module or in the web browser. `handlebars-i18n` is listed amongst i18next’s official [framework helpers](https://www.i18next.com/overview/supported-frameworks).

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
![Node.js version](https://img.shields.io/badge/node-%3E%3D18-brightgreen)
[![Build](https://github.com/fwalzel/handlebars-i18n/actions/workflows/node.js.yml/badge.svg)](https://github.com/fwalzel/handlebars-i18n/actions/workflows/node.js.yml/badge.svg)
[![Coverage Status](https://coveralls.io/repos/github/Aller-Couleur/handlebars-i18n/badge.svg?branch=master)](https://coveralls.io/github/Aller-Couleur/handlebars-i18n?branch=master)
[![Code Climate](https://codeclimate.com/github/Aller-Couleur/handlebars-i18n/badges/gpa.svg)](https://codeclimate.com/github/Aller-Couleur/handlebars-i18n)
[![Known Vulnerabilities](https://snyk.io/test/github/Aller-Couleur/handlebars-i18n/badge.svg)](https://snyk.io/test/github/Aller-Couleur/handlebars-i18n/badge.svg)
![npm](https://img.shields.io/npm/dt/handlebars-i18n)
![npm](https://img.shields.io/npm/dm/handlebars-i18n)
![GitHub stars](https://img.shields.io/github/stars/fwalzel/handlebars-i18n?style=social)

## Key Features & Advantages

- handlebars-i18n comes lightweight, well tested, and with detailed [examples](#detailed-examples)
- allows granular custom [presets](#generic-language-format-settings) per language
- supports Typescript
- has an optional [CLI](#additional-cli-helper-for-handlebars-i18n-available) for automatic Translations via DeepL

## Please Support

`handlebars-i18n` is free but not free of value. If you make serious use of handlebars-i18n, I’d be delighted if you

[![BuyMeACoffee](https://img.shields.io/badge/Buy%20Me%20a%20Coffee-ffdd00?style=for-the-badge&logo=buy-me-a-coffee&logoColor=black)](https://www.buymeacoffee.com/fwalzel)

## Install

```sh
npm i handlebars-i18n handlebars i18next
```

`handlebars` and `i18next` are peer dependencies, supported in versions `^4.7.10` (handlebars) and
`^26.5.11 || ^27.0.0` (i18next). handlebars-i18n uses the copies installed in your project, so the helpers are
registered on the same Handlebars your templates are compiled with, and both share one set of types with your own code.
npm 7+ and pnpm install missing peers automatically; with Yarn, add `handlebars` and `i18next` to your dependencies
yourself. Handlebars versions below 4.7.10 are not supported, as 4.7.9 and 4.7.10 contain security fixes. Note that
i18next 27 requires Node.js 22 or later; on older Node.js versions use i18next 26.

## Import

Import with ES6 syntax:

```typescript
import HandlebarsI18n from "handlebars-i18n";
HandlebarsI18n.init();
```

As commonJS within node environment:

```javascript
const HandlebarsI18n = require("handlebars-i18n");
HandlebarsI18n.init();
```

Usage in web browser (old school):

```javascript
<script src="handlebars.js"></script>
<script src="i18next.js"></script>
<script src="handlebars-i18n.js"></script>

<script>
  HandlebarsI18n.init()
</script>
```

Via CDN:

```javascript
<script src="https://cdn.jsdelivr.net/npm/handlebars-i18n@latest/dist/handlebars-i18n.min.js"></script>
```

[![Florian Walzel: What was design? Declarations and definitions from a century of creative quest](https://florianwalzel.com/wwd-hero-c.webp)](https://www.slanted.de/product/what-was-design/)

## Quick Example

Initialize i18next with your language strings and default settings:

```javascript
const i18next = require("i18next");

i18next.init({
  resources: {
    "en": {
      translation: {
        "phrase1": "What is good?",
        "phrase2": "{{thing}} is good."
      }
    },
    "de": {
      translation: {
        "phrase1": "Was ist gut?",
        "phrase2": "{{thing}} ist gut."
      }
    }
  },
  lng: "en"
});
```

Set your Handlebars.js data object:

```javascript
let data = {
  myItem: "handlebars-i18n",
  myPrice: 1200.99,
  myDate: "2020-03-11T03:24:00"
}
```

Initialize handlebars-i18n:

```javascript
HandlebarsI18n.init();
```

Optionally configure your language specific number, currency, and date-time defaults:

```javascript
HandlebarsI18n.configure([
  ["en", "PriceFormat", {currency: "USD"}],
  ["de", "PriceFormat", {currency: "EUR"}]
]);
```

Finally use in template:

```hbs
<p> {{__ "phrase1"}} </p>
```

* output: en → **What is good?** | de → **Was ist gut?**

```hbs
<p> {{__ "phrase2" thing=myItem}} </p>
```

* output: en → **handlebars-i18n is good.** | de → **handlebars-i18n ist gut.**

```hbs
<p> {{_date myDate}} </p>
```

* output: en → **March 11, 2020 at 3:24 AM** | de → **11.3.2020, 03:24**

```hbs
<p> {{_price myPrice}} </p>
```

* output: en → **\$1,200.99** | de → **1.200,99 $**

## Detailed Examples

:point_right: See the *examples folder* in the repo for more use cases and details.

- Open [examples/browser-example/index.html](examples/browser-example/index.html) in your web browser to see an implementation with a simple UI.
- Prompt `npm run example:js` from the root of this repo to log a very basic node example to console.
- Prompt `npm run example:ts` to compile and log a typescript example.

## Additional CLI Helper for Handlebars-i18n available

:metal: `handlebars-i18n` has its own command line
interface [handlebars-i18n-cli](https://www.npmjs.com/package/handlebars-i18n-cli).

```sh
npm i handlebars-i18n-cli --save-dev
```

* programmatically extract/ update translation strings from handlebars templates and generate i18next conform
  JSON files from it
* automatic translation of i18next JSON via [DeepL’s](https://www.deepl.com/en/pro-api/) free API

## Template Functions

**Translations**

- [`__`](#__)
- [`__fallback`](#__fallback)
- [`keyExists`](#keyexists)

**Selected language**

- [`_locale`](#_locale)
- [`localeIs`](#localeis)

**Dates**

- [`_date`](#_date)
- [`_dateAdd`](#_dateadd)
- [`_dateDiff`](#_datediff)
- [`_dateRange`](#_daterange)
- [`_dateRel`](#_daterel)
- [`isFuture`](#isfuture)
- [`isPast`](#ispast)

**Numbers & prices**

- [`_num`](#_num)
- [`_percent`](#_percent)
- [`_price`](#_price)

---

### `__`

Returns the phrase associated with the given key for the selected language. `__` will take all options
i18next’s [t-function](https://www.i18next.com/overview/api#t) would take.
The key can be passed hard encoded in the template when written in quotes:

```hbs
{{__ "keyToTranslationPhrase"}}
```

… or it can be referenced via a handlebars variable:

```hbs
{{__ keyFromHandlebarsData}}
```

**Variable Replacement**

Template usage:

```hbs
{{__ "whatIsWhat" a="Everything" b="fine"}}
```

The i18next resource:

```javascript
"en" : {
  translation : {
    "whatIsWhat" : "{{a}} is {{b}}."
  }
}
```

* output: en → **Everything is fine.**

**Plurals**

```hbs
{{__ "keyWithCount" count=8}}
```

```javascript
"en" : {
  translation : {
    "keyWithCount_one" : "{{count}} item", 
    "keyWithCount_other" : "{{count}} items"
  }
}, ...
```

**Override the globally selected language**

```hbs
{{__ "key1" lng="de"}}
```

Will output the contents for `de` even though a different language is globally set.

**Looping over an array (or object) of translations**

```hbs
<ul>
  {{#each (__ "fruits")}}
    <li>{{this}}</li>
  {{/each}}
</ul>
```

In this case the key `fruits` would contain an array of translation strings, like:

```javascript
{
  en: {
    translation: {
      fruits: ["Apple", "Banana", "Cherry"]
    }
  },
  returnObjects: true
}
```

It is recommended to set `returnObjects` actively to `true` in the `i18next.init` object if you want to loop over
an array or objects of properties.

---

### `__fallback`

Like `__`, retrieves a translation for a given key, but allows a fallback to another translation
key or to a literal default text when the primary key does not resolve to a translation.

```hbs
{{__fallback "missing.key" fallbackKey="default.message"}}
{{__fallback "missing.key" fallbackText="Default message"}}
```

* if `key` exists, its translation is returned (same as `__`), ignoring `fallbackKey`/`fallbackText`.
* if `key` does not exist and `fallbackKey` is given and exists, the translation of `fallbackKey` is returned.
* if `key` does not exist and either no `fallbackKey` is given or it also does not exist, `fallbackText` is
  returned verbatim (not translated).
* if none of `key`, `fallbackKey`, `fallbackText` resolves to anything, the key itself is returned, just like `__`.

**Plurals**

`__fallback` supports `count` just like `__`, applied to whichever key (`key` or `fallbackKey`) ends up being used:

```hbs
{{__fallback "missing.key" fallbackKey="itemCount" count=3}}
```

---

### `keyExists`

Checks if a i18next translation key exists. Returns `true` or `false`.

```hbs
{{#if (keyExists "myKey")}} {{__ "myKey"}} {{/if}}
```

---

### `_locale`

Returns the shortcode of i18next’s currently selected language such as `en`, `de`, `ja` … etc.

```hbs
{{_locale}}
```

---

### `localeIs`

Checks a string against i18next’s currently selected language. Returns `true` or `false`.

```hbs
{{#if (localeIs "en")}} ... {{/if}}
```

---

### `_date`

Outputs a formatted date according to the language specific conventions.

```hbs
{{_date}}
```

If called without argument the current date is returned. Any other input date can be passed as a conventional date
string, a number (timestamp in milliseconds), or a date array. `_date` accepts all arguments
Javascript’s [new Date()](https://developer.mozilla.org/de/docs/Web/JavaScript/Reference/Global_Objects/Date)
constructor would accept.

**Date argument given as date string:**

```hbs
{{_date "2020-03-11T03:24:00"}}
```

or

```hbs
{{_date "December 17, 1995 03:24:00"}}
```

**Date argument given as number (milliseconds since begin of unix epoch):**

```hbs
{{_date 1583922952743}}
```

**Date argument given as javascript date array** [year, monthIndex [, day [, hour [, minutes [,
seconds [, milliseconds]]]]]]:

```hbs
{{_date "[2012, 11, 20, 3, 0, 0]"}}
```

**Additional arguments for formatting:**

You can add multiple arguments for individual formatting.
See [Intl DateTimeFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat)
for your option arguments. Alternatively check this repo’s TS types
in [handlebars-i18n.d.ts](./dist/handlebars-i18n.d.ts).

```hbs
{{_date 1583922952743 year="2-digit" day="2-digit" timeZone="America/Los_Angeles"}}
```

---

### `_dateAdd`

Adds a time offset in a given unit to a date, returns the modified date.

```hbs
{{_dateAdd "1996-12-17" 24 unit="hour"}}
```

* output: en → **12/18/1996**

The first argument is a date (see function `_date` for valid date inputs). The second argument is a time amount given
as number. The option **unit** specifies the time amount. Possible units
are `second` | `minute` | `hour` | `day` | `week` | `month` | `quarter` | `year` (default is `hour`).
Further options as for function `_date` can be applied.

---

### `_dateDiff`

Outputs the time difference between two given dates in the requested unit.

```hbs
{{_dateDiff "2000-12-17" "2001-12-17" unit="year"}}
```

* output: en → **in 1 year**

The second date argument is subtracted from the first. If the difference is a positive value, a future event statement
is made. A negative value refers to a past date. (If no second argument is given, the default date is the present moment).
Allowed date input formats are similar to `_date`, options equal `_dateRel`. Default unit is `hour`.

---

### `_dateRange`

Outputs a date range string, formatted according to the language specific conventions.

```hbs
{{_dateRange "2021-01-10" "2021-01-12"}}
```

* output: en → **1/10/2021 – 1/12/2021**

By default `_dateRange` relies on [`Intl.DateTimeFormat.prototype.formatRange`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatRange),
which collapses the shared parts of both dates according to locale conventions (e.g. **Jan 10 – 12, 2021** instead of
**Jan 10, 2021 – Jan 12, 2021**). In environments where `formatRange` is unavailable (such as the `intl` polyfill used
as a fallback in Node), both dates are formatted individually and joined with a default separator (`" – "`) instead.

An optional third argument lets you define a custom separator string. When given, both dates are always formatted
individually (without collapsing) and joined with that separator:

```hbs
{{_dateRange "2021-01-10" "2021-01-12" " to "}}
```

* output: en → **1/10/2021 to 1/12/2021**

Allowed date input formats are the same as for `_date`. Further `Intl.DateTimeFormat` options (such as `month` or `day`)
can be applied the same way as for `_date`.

```hbs
{{_dateRange "2021-01-10" "2021-01-12" month="long" day="numeric"}}
```

* output: en → **January 10 – 12** (when `formatRange` is available)

---

### `_dateRel`

Outputs a string with a relative date statement, formatted according to the language specific conventions.

```hbs
{{_dateRel 7 unit="hour"}}
```

* output: en → **in 7 hours**

```hbs
{{_dateRel -7 unit="hour"}}
```

* output: en → **7 hours ago**

A positive number argument leads to a future event statement, a negative refers to a past date. Possible units
are `second` | `minute` | `hour` | `day` | `week` | `month` | `quarter` | `year` (default is `hour`).
For a complete set of options (such as `numberingSystem` or `localeMatcher`)
see [Intl.RelativeTimeFormat Constructor](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat/RelativeTimeFormat).
Alternatively check this repo’s TS types in [handlebars-i18n.d.ts](./dist/handlebars-i18n.d.ts).

---

### `isFuture`

Checks if a given date lies in the future, compared against a second date. Returns `true` or `false`.
If no second date is given, the comparison is made against the current moment.

```hbs
{{#if (isFuture "2030-01-01")}} This date is in the future. {{/if}}
```

```hbs
{{#if (isFuture "2030-01-01" "2025-01-01")}} 2030 is after 2025. {{/if}}
```

The first argument is the date to check (see function `_date` for valid date inputs). The optional second argument
is the date to compare against, given in the same accepted formats.

---

### `isPast`

Checks if a given date lies in the past, compared against a second date. Returns `true` or `false`.
If no second date is given, the comparison is made against the current moment.

```hbs
{{#if (isPast "2020-01-01")}} This date is in the past. {{/if}}
```

```hbs
{{#if (isPast "2020-01-01" "2025-01-01")}} 2020 is before 2025. {{/if}}
```

The first argument is the date to check (see function `_date` for valid date inputs). The optional second argument
is the date to compare against, given in the same accepted formats.

---

### `_num`

Outputs a formatted number according to the language specific conventions of number representation.

```hbs
{{_num 3.14159}}
```

**Additional arguments for formatting:**

You can add multiple arguments for individual formatting.
See [Intl NumberFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat)
for your option arguments. Alternatively check this repo’s TS types
in [handlebars-i18n.d.ts](./dist/handlebars-i18n.d.ts).

```hbs
{{_num 3.14159 maximumFractionDigits=2}}
```

* output: en → **3.14** | de → **3,14**

---

### `_percent`

Outputs a formatted percentage according to the language specific conventions of number representation.
The input value is expected as a fraction, e.g. `0.5` for 50%.

```hbs
{{_percent 0.5}}
```

* output: en → **50%** | de → **50 %**

**Additional arguments for formatting:**

You can add multiple arguments for individual formatting.
See [Intl NumberFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat)
for your option arguments. Alternatively check this repo’s TS types
in [handlebars-i18n.d.ts](./dist/handlebars-i18n.d.ts).

```hbs
{{_percent 0.157 maximumFractionDigits=1}}
```

* output: en → **15.7%** | de → **15,7 %**

---

### `_price`

Outputs a formatted currency string according to the language specific conventions of price representation.

```hbs
{{_price 9999.99}}
```

**Additional arguments for formatting:**

You can add multiple arguments for individual currency formatting.
See [Intl NumberFormat](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/NumberFormat)
for your option arguments. Alternatively check this repo’s TS types
in [handlebars-i18n.d.ts](./dist/handlebars-i18n.d.ts).

```hbs
{{_price 1000 currency="JPY" minimumFractionDigits=2}}
```

---

## How to use `HandlebarsI18n.configure` method

### Generic language format settings

Instead of defining the formatting options for each date, number or price anew, you can configure global settings for
all languages or only for specific languages.

```javascript
HandlebarsI18n.configure("all", "DateTimeFormat", {timeZone: "America/Los_Angeles"});
```

First argument is the language shortcode or `"all"` for all languages. Second is the format option you want to
address (`DateTimeFormat`, `RelativeTimeFormat`, `NumberFormat`, `PercentFormat`, or `PriceFormat`). Third argument is the options object
with the specific settings.

**Examples for generic settings:**

```javascript
HandlebarsI18n.configure("all", "RelativeTimeFormat", {style: "long", unit: "second"});
```

```javascript
HandlebarsI18n.configure("all", "NumberFormat", {numberingSystem: "latn", maximumFractionDigits: 0});
```

```javascript
HandlebarsI18n.configure("all", "PriceFormat", {currency: "HKD", currencyDisplay: "code"});
```

### Custom language format subsets

You can also define specific subsets to be used in the template, i.e. if you want the date in different formats such as:

- **2020** (`year-only`)
- **11.3.2020** (`standard-date`)
- **7:24:02** (`time-only`)

To do this, define a 4th parameter with a custom name:

```javascript
HandlebarsI18n.configure([
  ["en", "DateTimeFormat", {year: "numeric"}, "year-only"],
  ["en", "DateTimeFormat", {year: "numeric", month: "numeric", day: "numeric"}, "standard-date"],
  ['en', 'DateTimeFormat', {hour: "numeric", minute: "numeric", second: "numeric", hour12: false}, "time-only"]
]);
```

Call a subset in template with the parameter `format="custom-name"`, like:

```hbs
{{_date myDate format="year-only"}}
```

Subsets must be defined per language, a subset for "all" is invalid.

### The lookup cascade

The general lookup cascade is:

- **1st Priority**: The argument given in the template for custom configurations by the key "format",
  i.e. `{{_date format="my-custom-format"}}`
- **2nd Priority**: The extra argument(s) given in the template,
  e.g. `{{_date timeZone="America/Los_Angeles" year="2-digit"}}`
- **3rd Priority**: The global setting configured for the current language, such as "**en**"
- **4th Priority**: The global setting configured for **all** languages
- **Default**: The **Intl** default setting

**Example:**

This defines that all prices for all languages are represented in Dollar:

```javascript
HandlebarsI18n.configure("all", "PriceFormat", {currency: "USD"});
```

This defines that all prices for all languages are represented in Dollar, but that for the language French the currency
is Euro:

```javascript
HandlebarsI18n.configure([
  ["all", "PriceFormat", {currency: "USD"}],
  ["fr", "PriceFormat", {currency: "EUR"}]
]);
```

### Reset existing configuration

Dismiss all existing configurations:

```javascript
HandlebarsI18n.reset();
```

## Using custom instances of Handlebars and/or i18next

Sometimes you may want to use a Handlebars object you have already modified before, or you may want to use multiple
discrete instances of Handlebars. In this case you can pass you custom Handlebars instance to the init function to use
it instead of the generic Handlebars object like so:

```javascript
const HandlebarsModified = require("handlebars");
HandlebarsModified.registerHelper("foo", function () {
  return "bar"
});
HandlebarsI18n.init(HandlebarsModified);
```

HandlebarsI18n will have your previously defined method `foo` by now.

The same can be done for a custom instance of i18next. Pass it as the second argument to the `init` function.

```javascript
const i18nextCustom = require("i18next");
i18nextCustom.createInstance( /* pass some params here ... */);
HandlebarsI18n.init(null, i18nextCustom);
```

## Run tests

```sh
npm test
```

## License

MIT License, Copyright (c) 2020–26 Florian Walzel

## Contributing

Contributions are welcome! Please open an issue or submit a pull request on GitHub.

## Merci à vous

For your contribution, I would like to
thank [@MickL](https://github.com/MickL), [@dargmuesli](https://github.com/dargmuesli), and [@DiefBell](DiefBell).

## Note on alternatives

There is a *different* package named [handlebars-i18next](https://www.npmjs.com/package/handlebars-i18next)
by [@jgonggrijp](https://github.com/jgonggrijp) which might also suit your needs. Cheers!
