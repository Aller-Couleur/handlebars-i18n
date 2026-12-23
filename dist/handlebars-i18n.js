/********************************************************************
 * handlebars-i18n.js
 *
 * @author: Florian Walzel
 *
 * handlebars-i18n adds features for localization/
 * internationalization to handlebars.js
 *
 * Copyright (c) 2020-26 Florian Walzel, MIT License
 *
 *********************************************************************/


(function (root, factory) {

  if (typeof exports === 'object' && typeof module === 'object') {
    const Handlebars = require('handlebars'),
      i18next = require('i18next'),
      RelativeTimeFormat = require('relative-time-format');
    module.exports = factory(
      Handlebars,
      i18next,
      globalThis.Intl, // built-in Intl (Node.js ships full ICU data since v13)
      RelativeTimeFormat,
      process?.env?.NODE_ENV === 'TEST');
    // These look redundant, but Node.js detects the named exports of a CommonJS module
    // by scanning its source text. Without them, `import { init } from "handlebars-i18n"`
    // and `import * as HandlebarsI18n from "handlebars-i18n"` fail in ES modules.
    module.exports.init = module.exports.init;
    module.exports.configure = module.exports.configure;
    module.exports.reset = module.exports.reset;
  } else if (typeof define === 'function' && define.amd)
    define(['Handlebars', 'i18next'], function (Handlebars, i18next) {
      return factory(Handlebars, i18next, globalThis.Intl);
    });
  else if (typeof root.Handlebars === 'object'
    && typeof root.i18next === 'object'
    && typeof root.Intl === 'object')
    root['HandlebarsI18n'] = factory(root.Handlebars, root.i18next, root.Intl);
  else {
    console.error('@ handlebars-i18n: One or more dependencies are missing. Check for Handlebars, i18next and Intl.');
    return false;
  }

})(this, function (handlebars, i18next, Intl, RelativeTimePolyfill, isTest) {

  'use strict';

  // the object to store
  // configurations for specific languages (standard)
  // and custom settings.
  const defaultConf = {
    DateTimeFormat: {
      standard: {},
      custom: {}
    },
    RelativeTimeFormat: {
      standard: {
        all: {unit: 'hours'}
      },
      custom: {}
    },
    NumberFormat: {
      standard: {},
      custom: {}
    },
    PercentFormat: {
      standard: {},
      custom: {}
    },
    PriceFormat: {
      standard: {
        all: {style: 'currency', currency: 'EUR'}
      },
      custom: {}
    }
  };

  // make a copy of default object to hold (optional)
  // custom configuration to be defined by the user
  let optionsConf = JSON.parse(JSON.stringify(defaultConf));

  // object for holding polyfill languages in node environment
  const polyfillLangs = {};


  /*************************************
   * PRIVATE FUNCTIONS (HELPERS)
   *************************************/

  /**
   *
   * @param constructor
   * @param argArray
   * @returns {*|function(this:*)}
   * @private
   */
  function __applyToConstructor(constructor, argArray) {
    let args = [null].concat(argArray);
    let factoryFunction = constructor.bind.apply(constructor, args);
    return new factoryFunction();
  }

  /**
   *
   * @param hndlbrsOpts
   * @param lang
   * @param OCFormat
   * @returns {*}
   * @private
   */
  function __configLookup(hndlbrsOpts, lang, OCFormat) {

    // check if an options object with property hash exists, and holds some content
    if (typeof hndlbrsOpts === 'object'
      && typeof hndlbrsOpts.hash === 'object'
      && Object.keys(hndlbrsOpts.hash).length > 0) {

      let oh = hndlbrsOpts.hash;

      // check against a custom format, if nonexistent
      // return the options hash (= template configuration)
      if (typeof oh.format === 'undefined') {
        return oh;
      }
      // when custom format is given, check if the configuration was set ...
      else if (typeof OCFormat.custom[oh.format] !== 'undefined'
        && typeof OCFormat.custom[oh.format][lang] !== 'undefined') {
        return OCFormat.custom[oh.format][lang];
      }
    }

    // ... when no options for custom formats given, first check whether
    // the specific language has a generic definition
    if (typeof OCFormat.standard[lang] !== 'undefined')
      return OCFormat.standard[lang];

    // ... then check if a universal format definition for all languages exists
    if (typeof OCFormat.standard.all !== 'undefined')
      return OCFormat.standard.all;

    // no configuration delivered, fallback is Intl standard definition
    else
      return {};
  }

  /**
   *
   * @param lngShortcode
   * @param typeOfFormat
   * @param options
   * @param customFormat
   * @returns {boolean}
   * @private
   */
  function __validateArgs(lngShortcode, typeOfFormat, options, customFormat) {

    if (typeof lngShortcode !== 'string') {
      console.error('@ handlebars-i18n.configure(): Invalid argument <' + lngShortcode + '> ' +
        'First argument must be a string with language code such as "en".');
      return false;
    }

    if (!['DateTimeFormat', 'RelativeTimeFormat', 'NumberFormat', 'PercentFormat', 'PriceFormat'].includes(typeOfFormat)) {
      console.error('@ handlebars-i18n.configure(): Invalid argument <' + typeOfFormat + '>. ' +
        'Second argument must be a string with the options key. ' +
        'Use either "DateTimeFormat", "RelativeTimeFormat", "NumberFormat", "PercentFormat", or "PriceFormat".');
      return false;
    }

    if (typeof options !== 'object') {
      console.error('@ handlebars-i18n.configure(): Invalid argument <' + options + '> ' +
        'Third argument must be an object containing the configuration parameters.');
      return false;
    }

    if ((customFormat !== null && typeof customFormat !== 'undefined' && typeof customFormat !== 'string')
      || customFormat === '' || customFormat === ' ') {
      console.error('@ handlebars-i18n.configure(): Invalid argument <' + customFormat + '> ' +
        'Fourth argument (optional) must be a string naming your custom format configuration.');
      return false;
    }

    return true;
  }

  /**
   *
   * @param lang
   * @param formatType
   * @param options
   * @param customFormat
   * @returns {boolean}
   * @private
   */
  function __setArgs(lang, formatType, options, customFormat) {

    if (typeof customFormat !== 'undefined' && customFormat !== null) {
      // create object node with name of the configuration if not already existing
      if (typeof optionsConf[formatType].custom[customFormat] === 'undefined')
        optionsConf[formatType].custom[customFormat] = {};

      optionsConf[formatType].custom[customFormat][lang] = options;
    } else
      optionsConf[formatType].standard[lang] = options;

    return true;
  }

  /**
   *
   * @param input
   * @returns {boolean}
   * @private
   */
  function __isNumOrString(input) {
    return typeof input === 'number' || (typeof input === 'string' && input !== '')
  }

  /**
   *
   * @param dateInput
   * @returns {Date}
   * @private
   */
  function __createDateObj(dateInput) {

    let date;

    if (typeof dateInput === 'number') {
      // input as milliseconds since unix epoch, like: 1583922952743
      date = new Date(dateInput);
    } else if (typeof dateInput === 'string') {

      if (dateInput.charAt(0) === '[' && dateInput.slice(-1) === ']') {
        // input as array represented as string such as "[2020, 11]"
        dateInput = dateInput.substring(1, dateInput.length - 1).replace(/ /g, '');
        let dateArr = dateInput.split(',');
        let dateFactory = __applyToConstructor.bind(null, Date);
        date = dateFactory(dateArr);
      } else if (dateInput.toLowerCase() === 'now' || dateInput.toLowerCase() === 'today') {
        // input as word "now" or "today"
        date = new Date();
      } else {
        // input as date string such as "1995-12-17T03:24:00"
        date = new Date(dateInput);
      }
    } else {
      // fallback: today’s date
      date = new Date();
    }

    return date;
  }

  /**
   *
   * @param lang
   * @param opts
   * @returns {Intl.RelativeTimeFormat|*}
   * @private
   */
  function __getRelDateFormatPolyfill(lang, opts) {
    if (typeof Intl.RelativeTimeFormat === 'function')
      return new Intl.RelativeTimeFormat(lang, opts);
    else {
      if (typeof polyfillLangs[lang] === 'undefined') {
        try {
          polyfillLangs[lang] = require(`relative-time-format/locale/${lang}`);
        } catch (e) {
          console.error(e);
        }
      }
      RelativeTimePolyfill.addLocale(polyfillLangs[lang]);
      return new RelativeTimePolyfill(lang, opts);
    }
  }

  /**
   *
   * @param diff
   * @param unit
   * @returns {number}
   * @private
   */
  function __getDateDiff(diff, unit) {

    const divisions = {
      second: 1e3,
      seconds: 1e3,
      minute: 6e4,
      minutes: 6e4,
      hour: 3.6e6,
      hours: 3.6e6,
      day: 8.64e7,
      days: 8.64e7,
      week: 6.048e8,
      weeks: 6.048e8,
      month: 2.629746e9,
      months: 2.629746e9,
      quarter: 78894e5,
      quarters: 78894e5,
      year: 3.15576e10,
      years: 3.15576e10,
    }

    unit = unit || 'hour';
    return Math.trunc(diff / divisions[unit]);
  }

  /**
   *
   * @param lang
   * @param opts
   * @param dateA
   * @param dateB
   * @param separator
   * @returns {string}
   * @private
   */
  function __formatDateRange(lang, opts, dateA, dateB, separator) {

    const dateFormat = new Intl.DateTimeFormat(lang, opts);

    if (typeof separator === 'undefined')
      if (typeof dateFormat.formatRange === 'function')
        return dateFormat.formatRange(dateA, dateB);
      else
        separator = ' – ';

    return dateFormat.format(dateA) + separator + dateFormat.format(dateB);
  }

  /**
   *
   * @param hash
   * @returns {*|number}
   * @private
   */
  function __numberify(hash) {
    if (
      typeof hash === "string" &&
      hash !== "" &&
      !Number.isNaN(Number(hash))
    )
      return Number(hash);

    return hash;
  }


  /*************************************
   * PUBLIC INTERFACE
   *************************************/

  return {
    /**
     * configure the options for INTL number, currency, and date formatting
     *
     * @param langOrArr : string – the language key like 'fr' or 'all' for all languages
     *                 | array – an array with multiple options
     * @param typeOfFormat : string - DateTimeFormat | NumberFormat | PercentFormat | PriceFormat
     * @param options : object - the options object
     */
    configure: function (langOrArr, typeOfFormat, options, customFormatName) {

      if (typeof langOrArr !== 'string' && !Array.isArray(langOrArr)) {
        console.error('@ handlebars-i18n.configure(): Invalid argument <' + langOrArr + '> ' +
          'First argument must be a string with language code such as "en" or an array with language parameters.');
        return false;
      }

      if (Array.isArray(langOrArr)) {
        if (langOrArr.length < 1) {
          console.log('@ handlebars-i18n.configure(): ' +
            'You passed an empty array, no parameters taken.');
          return false;
        }
        langOrArr.forEach(elem => {
          if (__validateArgs(elem[0], elem[1], elem[2], elem[3]))
            __setArgs(elem[0], elem[1], elem[2], elem[3]);
          else
            return false;
        });
      } else {
        if (__validateArgs(langOrArr, typeOfFormat, options, customFormatName))
          __setArgs(langOrArr, typeOfFormat, options, customFormatName);
        else
          return false;
      }

      return true;
    },

    /**
     * resets the configuration to default state like it was before configure() has been called
     */
    reset: function () {
      optionsConf = JSON.parse(JSON.stringify(defaultConf));
      return true;
    },

    /**
     * init all handlebars helpers
     *
     * @param overrideHndlbrs | optional: pass an individual instance of handlebars object to the init() function
     * to override the generic instance required in LINE 37
     *
     * @param overrideI18n | optional: pass an individual instance of handlebars i18next to the init() function
     * to override the generic instance required in LINE 38
     *
     * @returns {*}
     */
    init: function (overrideHndlbrs, overrideI18n) {

      if (typeof overrideHndlbrs === 'object' && overrideHndlbrs !== null)
        handlebars = overrideHndlbrs;
      else if (typeof overrideHndlbrs !== 'undefined' && overrideHndlbrs !== null)
        console.error('@ handlebars-i18n.init(): Invalid Argument [1] given for overrideHndlbrs. ' +
          'Argument must be the Handlebars object. Using generic Handlebars object instead.');

      if (typeof overrideI18n === 'object' && overrideI18n !== null)
        i18next = overrideI18n;

      else if (typeof overrideI18n !== 'undefined' && overrideI18n !== null)
        console.error('@ handlebars-i18n.init(): Invalid Argument [2] given for overrideI18n. ' +
          'Argument must be the i18next object. Using generic i18next object on module level instead.');

      handlebars.registerHelper('__',
        /**
         * retrieves the translation phrase from a key given as string
         * use like: {{__ "key_name"}}
         * or with attributes: {{__ "key_with_count" count=7}}
         *
         * @param key
         * @param options
         * @returns {*}
         */
        function (key, options) {
          const hash = { ...(options.hash || {}) };

          // Coerce a numeric-string count (e.g. from JSON, DOM attributes,
          // or query strings) to a Number, since i18next only runs plural
          // resolution when opt.count is a non-string value.
          hash.count = __numberify(hash.count);

          // Force object/array return if needed
          const result = (typeof i18next !== "undefined")
            ? i18next.t(key, {...hash, returnObjects: true})
            : key;

          if (typeof result === "string") {
            return new handlebars.SafeString(result);
          }
          return result;
        }
      );

      handlebars.registerHelper('__fallback',
        /**
         * retrieves the translation phrase from a key given as string, with a
         * fallback to another translation key or to a literal default text
         * in case the primary key does not resolve to a translation.
         *
         * use like: {{__fallback "missing.key" fallbackKey="default.message"}}
         * or: {{__fallback "missing.key" fallbackText="Default message"}}
         * also supports count: {{__fallback "missing.key" fallbackKey="itemCount" count=3}}
         *
         * @param key
         * @param options
         * @returns {*}
         */
        function (key, options) {
          const hash = { ...(options.hash || {}) };
          const fallbackKey = hash.fallbackKey;
          const fallbackText = hash.fallbackText;
          delete hash.fallbackKey;
          delete hash.fallbackText;

          // Coerce a numeric-string count (e.g. from JSON, DOM attributes,
          // or query strings) to a Number, since i18next only runs plural
          // resolution when opt.count is a non-string value.
          hash.count = __numberify(hash.count);

          const translate = (k) => {
            const result = i18next.t(k, { ...hash, returnObjects: true });
            return (typeof result === "string")
              ? new handlebars.SafeString(result)
              : result;
          };

          if (typeof key === "string" && key !== "" && i18next.exists(key, hash))
            return translate(key);

          if (typeof fallbackKey === "string" && fallbackKey !== "" && i18next.exists(fallbackKey, hash))
            return translate(fallbackKey);

          if (typeof fallbackText === "string")
            return new handlebars.SafeString(fallbackText);

          return translate(key);
        }
      );
      handlebars.registerHelper('keyExists',
        /**
         * checks if a translation key exists
         * use like: {{#if (keyExists "myKey")}} {{__ "myKey"}} {{/if}}
         *
         * @param {string} key - The translation key to check
         * @returns {boolean}
         */
        function (key) {
          return i18next.exists(key);
        }
      );
      handlebars.registerHelper('_locale',
        /**
         * echos the current language
         * use like: {{_locale}}
         *
         * @returns {language|any|string|*|e}
         */
        function () {
          return i18next.language;
        }
      );
      handlebars.registerHelper('localeIs',
        /**
         * checks against the current language
         * use like: {{#if (localeIs "en")}} Hello EN {{/if}}
         *
         * @returns {language|any|string|*|e}
         */
        function (language) {
          return i18next.language === language;
        }
      );
      handlebars.registerHelper('_date',
        /**
         * formats a date according to the give internationalization options
         *
         * allows multiple input forms:
         * {{_date}}
         * -> returns the current date
         *
         * {{_date "now" hour="numeric" minute="numeric" second="numeric"}}
         * -> returns the current date with specific options
         *
         * {{_date 1583922952743}}
         * -> returns the date given in milliseconds since begin of unix epoch
         *
         * {{_date "2020-03-11T03:24:00"}} or {{_date "March 11, 2020 03:24:00"}}
         * -> returns the date given according to date string
         *
         * {{_date "[2020, 2, 11]"}}
         * -> returns the date given according to parameters: year, month, day, hours, minutes, seconds, milliseconds
         *
         * @link https://developer.mozilla.org/de/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat
         * @link: https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date
         *
         * @param dateInput : string | number
         * @param options
         */
        function (dateInput, options) {
          const date = __createDateObj(dateInput);
          const opts = __configLookup(options, i18next.language, optionsConf.DateTimeFormat);
          const dateFormat = new Intl.DateTimeFormat(i18next.language, opts);
          return dateFormat.format(date);
        }
      );
      handlebars.registerHelper('_dateAdd',
        /**
         * adds a time offset in a given unit to a date
         * -> returns the modified date
         *
         * @param dateInput
         * @param offset
         * @param options
         * @returns {string}
         */
        function (dateInput, offset, options) {

          if (typeof dateInput !== 'number' && typeof dateInput !== 'string')
            throw new Error('@ handlebars-i18n: invalid first argument "dateInput" was given for _dateAdd.');

          offset = __numberify(offset);

          if (typeof offset !== 'number')
            throw new Error('@ handlebars-i18n: invalid second argument "offset" was given for _dateAdd.');

          const date = __createDateObj(dateInput);

          const opts = __configLookup(options, i18next.language, optionsConf.DateTimeFormat);
          opts.unit = opts.unit || 'hour';

          switch (opts.unit) {
            case 'second':
            case 'seconds':
              date.setSeconds(date.getSeconds() + offset);
              break;
            case 'minute':
            case 'minutes':
              date.setMinutes(date.getMinutes() + offset);
              break;
            case 'hour':
            case 'hours':
              date.setHours(date.getHours() + offset);
              break;
            case 'day':
            case 'days':
              date.setDate(date.getDate() + offset);
              break;
            case 'week':
            case 'weeks':
              date.setDate(date.getDate() + offset * 7);
              break;
            case 'month':
            case 'months':
              date.setMonth(date.getMonth() + offset);
              break;
            case 'quarter':
            case 'quarters':
              date.setMonth(date.getMonth() + offset * 3);
              break;
            case 'year':
            case 'years':
              date.setFullYear(date.getFullYear() + offset);
              break;
            default:
              throw new Error('@ handlebars-i18n: invalid argument "unit" was given for _dateAdd.' +
                'Unit must be one of "second" | "minute" | "hour" | "day" | "week" | "month" | "quarter" | "year".');
          }

          const dateFormat = new Intl.DateTimeFormat(i18next.language, opts);
          return dateFormat.format(date);
        }
      );
      handlebars.registerHelper('_dateRel',
        /**
         * returns a relative date formatted according the options
         * a positive dateValue will address a future date, like 'in 1 day'
         * a negative dateValue will relate to a past date, like '1 day ago'
         *
         * _dateRel uses a polyfill in node environment because node’s Intl
         * does not support relative date formats.
         *
         * @link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/RelativeTimeFormat
         * @link https://www.npmjs.com/package/relative-time-format
         *
         * @param dateValue
         * @param options
         * @returns {string}
         */
        function (dateValue, options) {
          const relDate = parseInt(dateValue);
          const opts = __configLookup(options, i18next.language, optionsConf.RelativeTimeFormat);
          const relDateFormat = __getRelDateFormatPolyfill(i18next.language, opts);
          return relDateFormat.format(relDate, opts.unit);
        }
      );
      handlebars.registerHelper('_dateDiff',
        /**
         * Outputs the relative time difference between two given dates in the requested unit.
         *
         * @param dateInputA
         * @param dateInputB
         * @param options
         * @returns {string|null}
         */
        function (dateInputA, dateInputB, options) {

          let dateDiff;
          let opts = __configLookup(options, i18next.language, optionsConf.RelativeTimeFormat);

          if (!__isNumOrString(dateInputA)) {
            console.error('@ handlebars-i18n: invalid first argument dateInputA was given for _dateDiff.');
            return null;
          }

          dateInputB = dateInputB || 'now';

          let dateA = __createDateObj(dateInputA);
          let dateB = __createDateObj(dateInputB);

          dateDiff = dateA - dateB;

          const relDate = __getDateDiff(dateDiff, opts.unit);
          const relDateFormat = __getRelDateFormatPolyfill(i18next.language, opts);
          return relDateFormat.format(relDate, opts.unit);
        }
      );
      handlebars.registerHelper('_dateRange',
        /**
         * formats a date range according to the given internationalization options.
         *
         * by default it relies on Intl.DateTimeFormat.prototype.formatRange, which
         * produces a locale specific, collapsed range notation, e.g.
         * {{_dateRange "2021-01-10" "2021-01-12"}} -> "Jan 10 - 12, 2021" (en)
         *
         * when a separator is given, both dates are formatted individually and
         * joined with that separator instead of using the collapsed notation:
         * {{_dateRange "2021-01-10" "2021-01-12" " to "}} -> "Jan 10, 2021 to Jan 12, 2021"
         *
         * @link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatRange
         *
         * @param dateInputA
         * @param dateInputB
         * @param separator : string (optional)
         * @param options
         * @returns {string|null}
         */
        function (dateInputA, dateInputB, separator, options) {

          // the separator argument is optional; when the template call omits it,
          // Handlebars passes the options hash object as the third argument instead.
          if (typeof separator === 'object' && separator !== null) {
            options = separator;
            separator = undefined;
          }

          if (!__isNumOrString(dateInputA)) {
            console.error('@ handlebars-i18n: invalid first argument dateInputA was given for _dateRange.');
            return null;
          }

          if (!__isNumOrString(dateInputB)) {
            console.error('@ handlebars-i18n: invalid second argument dateInputB was given for _dateRange.');
            return null;
          }

          const opts = __configLookup(options, i18next.language, optionsConf.DateTimeFormat);

          const dateA = __createDateObj(dateInputA);
          const dateB = __createDateObj(dateInputB);

          return __formatDateRange(i18next.language, opts, dateA, dateB, separator);
        }
      );
      handlebars.registerHelper('isFuture',
        /**
         * checks if a given date is in the future compared to another date.
         * When no date second is given, it will compare against the current date.
         *
         * @param initialDate
         * @param compareDate
         * @returns {boolean}
         */
        function (initialDate, compareDate) {
          compareDate = compareDate ? __createDateObj(compareDate) : new Date();
          let date = __createDateObj(initialDate);
          return date > compareDate;
        }
      );
      handlebars.registerHelper('isPast',
        /**
         * checks if a given date is in the past compared to another date.
         * When no second date is given, it will compare against the current date.
         *
         * @param initialDate
         * @returns {boolean}
         */
        function (initialDate, compareDate) {
          compareDate = compareDate ? __createDateObj(compareDate) : new Date();
          let date = __createDateObj(initialDate);
          return date < compareDate;
        }
      );
      handlebars.registerHelper('_num',
        /**
         * formats a given number by internationalization options
         *
         * use with preset: {{_num 3000}}
         * or with individual option parameters: {{_num 3000 minimumFractionDigits=2}}
         *
         * @link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat
         *
         * @param number : number
         * @param options
         * @returns {*}
         */
        function (number, options) {

          let opts = __configLookup(options, i18next.language, optionsConf.NumberFormat);

          const priceFormat = new Intl.NumberFormat(i18next.language, opts);
          return priceFormat.format(number);
        }
      );
      handlebars.registerHelper('_percent',
        /**
         * formats a given number as a percentage by internationalization options
         *
         * the input value is expected as a fraction, e.g. 0.5 for 50%
         *
         * use with preset: {{_percent 0.5}}
         * or with individual option parameters: {{_percent 0.157 maximumFractionDigits=1}}
         *
         * @link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat
         *
         * @param number : number
         * @param options
         * @returns {*}
         */
        function (number, options) {

          const opts = {
            style: 'percent',
            ...__configLookup(options, i18next.language, optionsConf.PercentFormat)
          };

          const percentFormat = new Intl.NumberFormat(i18next.language, opts);
          return percentFormat.format(number);
        }
      );
      handlebars.registerHelper('_price',
        /**
         * formats a number as currency
         *
         * use with preset: {{_price 4999.99}}
         * or with individual option parameters: {{_price 4999.99 currency="EUR" minimumFractionDigits=2}}
         *
         * @link https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/NumberFormat
         *
         * @param price : number
         * @param options
         * @returns {*}
         */
        function (price, options) {

          let opts = __configLookup(options, i18next.language, optionsConf.PriceFormat);

          // for convenience automatically add the object parameter style:'currency' if not given
          if (typeof opts['style'] !== 'string' && typeof opts['currency'] === 'string')
            opts['style'] = 'currency';

          const priceFormat = new Intl.NumberFormat(i18next.language, opts);
          return priceFormat.format(price);
        }
      );

      return handlebars;
    },

    /**
     * we conditionally export the helpers to be able to test against them;
     * in production they are not exported.
     */
    ...(isTest) && {
      private: {
        applyToConstructor: __applyToConstructor,
        configLookup: __configLookup,
        validateArgs: __validateArgs,
        setArgs: __setArgs,
        isNumOrString: __isNumOrString,
        createDateObj: __createDateObj,
        getRelDateFormatPolyfill: __getRelDateFormatPolyfill,
        getDateDiff: __getDateDiff,
        formatDateRange: __formatDateRange
      }
    },
  }
});
