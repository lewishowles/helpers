# Changelog

## 3.1.1: 2026-12-14

### Fixed

- `isPlainObject` now recognises plain objects made in another JavaScript realm, such as a `node:vm` context or an iframe, and objects with a null prototype. Objects created with `Object.create(someObject)` are no longer plain. `isEqual`, `deepMerge` and the other helpers that check for plain objects now treat cross-realm plain objects like any other plain object, so `isEqual` compares them by their contents. The same applies to objects with a null prototype, so `isEqual` now finds `Object.create(null)` with the same keys and values equal to an object literal.

## 3.1.0: 2026-11-12

### Added

- Added `toSentenceCase` to turn identifiers and loose text into one sentence-case label, lowercasing all words and capitalising the first letter.

### Changed

- `formatDate` and `formatRelativeDate` now reuse one Intl formatter for each combination of locale, time zone and options instead of building a new one on every call, so formatting a long list of dates is much faster.
- `validateField` now runs a field's rules together and keeps error messages in rule order. `validateForm` now checks fields together and keeps results in field order. Rules that change shared form data or call rate-limited services may now overlap.

### Fixed

- `trim`, `ltrim` and `rtrim` now remove every whole copy of a string pattern longer than one character, and nothing else, so `trim("ababXabab", "ab")` gives `"X"` instead of `"abXab"`. Long runs of whitespace or of a repeated pattern before another character now trim quickly instead of stalling.
- `pick`, `pickAs` and `omit` now keep a `__proto__` key in their result, instead of dropping it or replacing the result's prototype.

## 3.0.0: 2026-10-19

### Breaking changes

- `required` now passes when the value is `false`, instead of failing. `required_if` does the same when it makes a field required. If a checkbox must be ticked, replace `required` with `accepted`.

### Added

- Added the `accepted` validation rule for must-tick checkboxes. It passes only when the field value is `true`, so an unticked or missing checkbox fails even when the field has no `required` rule.
- Added a new default `time` format for date helpers.

## 2.0.0: 2026-10-10

### Breaking changes

- Node.js 24 or newer is now required, up from Node.js 20. Upgrade Node before installing this version.
- `toNullableNumber` now returns `null` for whitespace-only strings instead of `0`, so blank numeric form fields remain empty. If your code treats a blank field as `0`, check for `null` instead.
- `round` now throws a `RangeError` when `decimals` is not a whole number, such as `1.5`, instead of returning a meaningless result. Pass a whole number of decimal places.

### New helpers

#### array

- Added `rankByMatch`: filters items by a case-insensitive label match, then ranks shorter labels and earlier matches first while keeping tied items in input order.

#### date

- Added `isTemporalDate`: recognises supported Temporal date values across compatible module copies, with an optional type-specific check.

#### object

- Added `transformProperties`: returns a shallow copy with selected own property values transformed, leaving other properties in place.

#### string

- Added `pluralise`: returns the singular or plural form of an English word for a count, without the count itself; an invalid count gives the plural.

### Fixes

- `toggleItem` now treats null and undefined items or entries as lacking the key when matching by a key, instead of throwing an error.
- `isDefined` now narrows its argument in TypeScript and editors: after a true result, `null` and `undefined` are removed from the value's type, so `items.filter(isDefined)` returns an array without them.
- The generated README now documents helper return values, errors, and every example.
- `isEqual` now compares an array hole as `undefined` in both argument orders, including in nested arrays, so a hole in the first array no longer matches any value in the second.
- `keyBy` now stores an item whose key value is `__proto__` under its own key instead of replacing the result's prototype.
- `countBy` now counts items whose value is a built-in property name, such as `constructor`, `toString` or `__proto__`, under their own keys instead of returning incorrect counts or dropping them.
- `groupBy` now groups items whose value is a built-in property name, such as `constructor`, `toString` or `__proto__`, under their own keys instead of throwing or changing the result's prototype.
- `toggleItem` now adds the item to an empty array instead of returning an empty array.
- `round` now rounds to zero decimal places when decimals are omitted or explicitly `undefined`.
- `chunk` now returns an empty array for zero, negative, fractional, non-finite, or non-number sizes instead of looping or returning the original array.
- `getNextIndex` now keeps wrapped indices within the array, including reverse movement through a one-item array or from a negative exact multiple. Non-whole indices return `0`.
- Date helpers now accept and process supported Temporal values from another compatible `temporal-polyfill` copy without relying on shared constructor identity.
- The `getSlotText` type declaration now accepts the optional `options` argument (`props` and `trim`) and a vnode array, matching what the helper already supports.

## 1.7.1: 2026-07-10

### New helpers

#### date

- Added `hasDateParts`: checks whether a `{ day, month, year }` object has at least one non-empty part, for date-parts form validation.

### Fixes

- `required` and `required_if` now treat empty arrays as missing values, so empty checkbox groups fail required validation.
- Added the `valid_date` form rule for date-parts fields, validating partial and invalid dates while skipping untouched or fully cleared optional fields.
- Optional single-field form rules now skip missing values consistently, including `null`, empty strings, `false`, and empty arrays.

## 1.7.0: 2026-07-06

### New helpers

#### array

- Added `countBy`: counts occurrences in an array of objects grouped by a property value. Mirrors the `groupBy` signature and dot-path support, returning counts instead of sub-arrays.
- Added `firstWhere`: returns the first item in an array matching a predicate function or a filter object. Filter-object form supports dot-path notation and uses strict equality with AND logic.

#### date

- Added `addToDate`: shifts a `parseDate`-compatible value by a calendar amount (`day`/`week`/`month`/`year`), returning a new Temporal value of the same precision. Negative amounts subtract; `0` returns the same date.

### Changes

#### array

- Extended `sortByProperty` with an optional multi-criteria form: passing an array of `{ property, ascending }` objects sorts by each in order, using the first non-zero comparison.

#### date

- Exposed `getDateHelpersConfig` from the `@lewishowles/helpers/date` subpath. Previously internal, now available for projects building custom date helpers that need to respect the same global defaults set via `configureDateHelpers`.

### Fixes

- `vue` is now an optional peer dependency rather than a dev dependency. The `@lewishowles/helpers/vue` subpath imports from `vue` at runtime, so a production-only install no longer breaks the Vue helpers. Consumers who only use the root import do not need Vue installed.

## 1.6.0: 2026-07-03

### New helpers

#### date

- Added `getDateParts`: converts any `parseDate`-compatible input into `{ year, month, day }`, for `<input type="date">`-style three-field date components. Instants and zoned date-times are anchored to the configured or per-call timezone first.
- Added `toDateFromParts`: builds a `Temporal.PlainDate` from `{ year, month, day }` parts. Out-of-range parts (e.g. day 30 in February) are rejected rather than clamped.
- Extended `parseDate`: now also accepts a `{ year, month, day }` parts object as input, so `formatDate`/`toEpochMilliseconds` accept parts directly too.

#### general

- Added `isDefined`: checks whether a value is neither `null` nor `undefined`. Unlike a falsy check, treats `0`, `""`, and `false` as defined values.
- Added `isEqual`: deep-equality check for JSON-safe values (primitives, arrays, plain objects). Primitives use SameValueZero semantics, so `NaN` equals `NaN`; `null` and `undefined` are not equal to each other; key order doesn't matter for objects.

#### number

- Added `toNullableNumber`: coerces a value to a number, returning `null` for empty string, `null`, or `undefined`. Useful for form round-trips where absent numeric fields should be `null` rather than `0` or `NaN`.
- Added `toPercentage`: calculates the percentage of a value relative to a total, returning `0` when the total is zero or falsy to avoid division by zero. Non-finite inputs return `0`; the result is not clamped.

#### object

- Added `firstDefinedPath`: tries each dot-notation path in turn, returning the first defined value found. Paths with `null` or `undefined` values are skipped. Useful for extracting data from responses with varying shapes without hard-coding one structure.
- Added `isPlainObject`: checks whether a value is a plain object literal, excluding arrays, `null`, and non-plain objects such as `Date`, `Map`, `Set`, or class instances.
- Added `mapArrayProperty`: returns a shallow copy of an object with the array at `property` replaced by the result of mapping it. Missing, empty, or non-array `property` resolves to `[]` in the result rather than being omitted. An invalid (non-string or empty) `property` returns a shallow copy of the object unchanged.

#### string

- Added `capitalise`: uppercases the first character of a string, leaving the rest unchanged. Returns an empty string for non-string inputs.
- Extended `truncate`: added `position` option (`"start"`, `"end"`, `"middle"`, default `"end"`) to truncate from the front, end, or middle of a string. The `"middle"` position splits the available length either side of the decoration using `Math.ceil`/`Math.floor`.
- Added `toKebabCase`: converts a string to kebab-case using a word-boundary tokeniser that correctly handles acronyms (`APIKey` → `api-key`), digit boundaries (`item2Name` → `item2-name`), and mixed separators.
- Added `toCamelCase`: converts a string to camelCase, normalising acronyms and mixed separators.
- Added `toPascalCase`: converts a string to PascalCase, normalising acronyms and mixed separators.
- Added `toSnakeCase`: converts a string to snake_case, handling the same boundaries as the other case-conversion helpers.
- Added `toScreamingSnakeCase`: converts a string to SCREAMING_SNAKE_CASE, uppercasing all tokens joined by underscores.
- Added `toNullableString`: coerces a value to a string, returning an empty string for `null` or `undefined`. Useful for form round-trips where absent string fields should be `""` rather than `"null"` or `"undefined"`.

## 1.5.0: 2026-06-30

### New helpers

#### general

- Added `debounce`: delays invoking a function until `delay` ms have elapsed since the last call. Supports `leading` / `trailing` edge options (default trailing-only) and exposes `.cancel()` and `.flush()`.
- Added `throttle`: guarantees at most one invocation per `delay` ms window. Fires on the leading edge and, by default, once more on the trailing edge if calls arrived during the cooldown. Supports `leading` / `trailing` options and exposes `.cancel()` and `.flush()`.
- Added `resolveOrFallback`: resolves a promise, returning its value, or a fallback if it rejects. Always returns a promise. A function fallback is called lazily, only on rejection. Non-thenable inputs resolve as-is, except `null` / `undefined`, which resolve to the fallback.
- Added `settle`: awaits an array of promises (or plain values) and reports every outcome as `{ values, errors, results }`. Each `results` entry carries its original `index`, so a failure can be mapped straight back to its input (which call failed) without the input array; `values` and `errors` are convenience arrays for bulk-action patterns. Non-thenable values (including functions) are treated as fulfilled and never invoked.

#### array

- Added `moveItem`: returns a new array with the item at `fromIndex` moved to `toIndex`. `toIndex` is interpreted after removal (following the standard drag-and-drop convention) and clamped to `[0, length - 1]`.

#### object

- Added `renameProperties`: returns a new object with keys renamed via a `{ oldKey: newKey }` mapping, keeping all other keys in place and never mutating the original. Plain objects only; renaming is shallow. If a `newKey` already exists elsewhere, the renamed value wins and takes the original `oldKey` position. Use `pickAs` instead to project/whitelist keys into a new shape.
- Added `deepMergeWith`: like `deepMerge`, but with a configurable `arrayStrategy` (`"replace"` default, `"concatenate"`, or `"merge"`). Sources are passed as a single array so `options` can occupy a stable trailing position. Class instances are preserved as in `deepMerge`; inputs are not mutated.

### Changes

- `deepCopy` now uses the built-in `structuredClone` where possible, so `Date`, `Map`, `Set`, `RegExp`, typed arrays, and cyclic references are cloned correctly instead of being flattened to `{}`. For values `structuredClone` cannot handle (such as objects containing functions), it falls back to a recursive copy that copies functions by reference and preserves cyclic references via a `WeakMap`. Non-objects still pass through unchanged.

## 1.4.3: 2026-06-29

### Fixes

- `CHANGELOG.md` is now included in the published npm package.

## 1.4.2: 2026-06-28

### Fixes

- `deepMerge` now preserves class instances (`Date`, custom classes, Vue refs) instead of flattening them into `{}`. Recursion is restricted to plain objects (those whose `constructor` is `Object`) via an `isPlainObject` guard, replacing the broader `isObject` check. When source and target disagree on plain-object vs class instance at the same key, the source value replaces the target.

## 1.4.1: 2026-06-27

### Fixes

- Root import (`@lewishowles/helpers`) no longer re-exports Vue helpers, so it does not require Vue to be installed. Vue helpers remain available through the `@lewishowles/helpers/vue` subpath.

## 1.4.0: 2026-06-27

### New helpers

#### array

- Added `groupBy`: groups an array of objects into sub-arrays keyed by a property value. Supports dot-path notation for nested properties via `getPathValue`. Items with missing property values are grouped under `"undefined"`.
- Added `partition`: splits an array into a tuple of `[matching[], nonMatching[]]` based on a predicate. Always returns two arrays, even for non-array or non-function predicate input.
- Added `uniqueBy`: removes duplicate objects from an array based on a property value, keeping the first occurrence. Supports dot-path notation via `getPathValue`.

#### object

- Added `flattenObject`: collapses a nested object into a single-level object with dot-notation keys. Arrays are preserved as leaf values rather than being flattened into indexed keys.
- Added `pickAs`: picks and renames keys from an object via a mapping of `{ outputKey: sourcePath }`, using `getPathValue` for source-path resolution so dot-notation flattening works for free.

## 1.3.0: 2026-06-26

### Changes

- `validateField` and `validateForm` are now async, returning `Promise<ValidationResult>` and `Promise<{ valid, validated, results }>` respectively. Sync callers must `await` the result.
- `validateField` now accepts [Standard Schema](https://github.com/standard-schema/standard-schema) objects (Zod, Valibot, ArkType schemas) in the rules array alongside object rules and function shorthand. Schemas are detected via the `~standard` property, validated through `~standard.validate(value)`, and any returned issues are mapped to error strings.
- Function shorthand rules are now awaited, so async functions work naturally in the rules array.

## 1.2.0: 2026-06-26

### New helpers

#### array

- Added `toggleItem` to add an item to an array if absent, or remove all occurrences if present. Supports an optional comparator: either a function `(a, b) => boolean` or a string key for object matching. Always returns a new array.
- Added `range` to generate a numeric array between two values, inclusive of both ends. Supports single-argument shorthand (`range(5)` → `[0..5]`), explicit start and end, and an optional step. Direction is inferred automatically when `start > end`; a negative step can also be passed explicitly.

#### form

- Added `validateForm` to validate multiple fields at once, delegating to `validateField` for each field's rules. Returns `{ valid, validated, results }` where `results` maps each field name to its `validateField` result. Cross-field rules work naturally because the full `formData` is passed through.

## 1.1.0: 2026-06-25

### Fixes

- `updateCurrentUrlParameter` now preserves existing `window.history.state` when updating the URL, instead of replacing it with `null`. Passing `null` cleared any state set by the SPA or other callers, which could break navigation or component state restoration.

- `validateField` now accepts bare functions in the rules array as a shorthand for custom validation. Each function receives `(value, formData)` and returns an error message string (single error), a string array (multiple errors), or any other value (valid). Object rules continue to work unchanged.

### New helpers

#### date

- Added `configureDateHelpers` to set project-wide locale, timezone, input format, default format, and named output formats. Defaults are `en-GB`, `Europe/London`, and Day.js-style `DD/MM/YYYY` token parsing.
- Added `parseDate` to convert `Date`, timestamps, Temporal types, ISO/RFC 9557 strings, and configured token-format strings into Temporal date values. Invalid or empty input returns `null`.
- Added `toEpochMilliseconds` to convert supported date input into epoch milliseconds. Plain dates and plain date-times are anchored to the configured timezone before conversion.
- Added `formatDate` to format supported date input using a named configured format, a Day.js-style token string, or `Intl.DateTimeFormat` options. Uses the configured locale, timezone, and default format.
- Added `getRelativeDateParts` to compute the relative value and unit between two dates, returning parts suitable for `Intl.RelativeTimeFormat` or custom UI rendering.
- Added `formatRelativeDate` to format a supported date input as a relative date string (e.g. `3 minutes ago`, `in 2 days`), using `Intl.RelativeTimeFormat` with the configured locale.

## 1.0.1

### Fixes

- `callComponentMethod` now calls the method with its component bound as `this`. Detached calls broke native DOM methods such as `focus` and `showModal`, which throw when invoked without their owning element.

## 1.0.0

### New helpers

- `ensureArray` - Ensures the input is an array by converting any non-array values to a single-item array.
- The package now has a root export, so helpers can be imported from `@lewishowles/helpers`.

#### object

- `pluckPathValues` - Retrieve nested path values from each object in an array.

#### url

- `getSearchParameter` - Retrieve a parameter from a search string or `URLSearchParams`.
- `removeSearchParameter` - Remove a parameter from a search string or `URLSearchParams`.
- `updateSearchParameter` - Add, remove, or update a parameter in a search string or `URLSearchParams`.

#### form

- `validateField` now has four cross-field rules. Each can read the whole `formData`, not just its own field's value:
  - `custom` - An escape hatch that runs your `validate(value, formData)` and passes when it returns a truthy value.
  - `required_if` - Requires a value only when another field meets a condition (`field` strictly equals `value`, or `field` has a value when `value` is omitted).
  - `same` - Requires the value to match another field's value.
  - `different` - Requires the value to differ from another field's value.

### Breaking changes

#### Object and array helper names

Several helpers have been renamed so their names describe what they do more clearly.

| Before                  | After             |
| ----------------------- | ----------------- |
| `add`                   | `addProperty`     |
| `forget`                | `removePathValue` |
| `get`                   | `getPathValue`    |
| `hasAny`                | `hasAnyPath`      |
| `set`                   | `setPathValue`    |
| `sortObjectsByProperty` | `sortByProperty`  |

The old helper names are no longer exported.

`getPathValue` now returns `undefined` when a path is missing unless you pass a fallback value.

```js
getPathValue(object, "user.name");
getPathValue(object, "user.name", "Unknown");
```

Use `pluckPathValues` when you need the same nested path from every object in an array.

```js
pluckPathValues(users, "profile.name");
```

#### Form validation

`validateField` now returns a structured result instead of `true` or an array of errors.

```js
const result = validateField(value, rules);

if (!result.valid) {
	console.log(result.errors);
}
```

The result shape is:

```js
{
	valid: boolean,
	errors: string[],
	validated: boolean,
}
```

#### Vue helpers

`runComponentMethod` has been replaced by `callComponentMethod`.

`callComponentMethod` returns the method's result, including promises, while keeping the same safe handling for missing methods.

#### URL helpers

Search-parameter helpers are now available for code that should not read or write `window`.

Use these for pure search-string or `URLSearchParams` work:

- `getSearchParameter`
- `updateSearchParameter`
- `removeSearchParameter`

Use the URL helpers when you want browser URL behaviour:

- `getCurrentUrlParameter`
- `updateCurrentUrlParameter`
- `removeCurrentUrlParameter`

The browser URL helpers have been renamed to make their `window` usage clear.

| Before               | After                       |
| -------------------- | --------------------------- |
| `getUrlParameter`    | `getCurrentUrlParameter`    |
| `removeUrlParameter` | `removeCurrentUrlParameter` |
| `updateUrlParameter` | `updateCurrentUrlParameter` |

#### Package format

The package is now ESM-only. Use `import` instead of `require`.

```js
import { getPathValue } from "@lewishowles/helpers";
```

#### Safer invalid input

`sortByProperty` now returns `[]` when the first argument is not an array.

## 0.19.0 - 2024-05-07

### New helpers

#### vue

- `getSlotText` - Retrieve the text from the given Vue slot.

## 0.18.0 - 2024-03-04

### New helpers

#### object

- `add` - Add a key/value pair to an object if that key doesn't already have a value
- `forget` - Remove the given (optionally deeply nested) key from the given object
- `hasAny` - Check whether the given object has any of the (optionally deeply nested) keys
- `keyBy` - Convert an array of objects into a single object keyed by the value of the given property
- `set` - Set the value of an (optionally deeply nested) key.
- `unwrap` - Retrieve the value from a single-key object

#### array

- `chunk` - Chunk the given array into arrays of the given size
- `compact` - Remove any falsy values from an array

### Updates

- `get` - Now has a new third parameter for the value to return when the path is not found.

## 0.17.0 - 2025-01-26

### New helpers

#### url

- `getUrlParameter` - Retrieve the current value of a given parameter.

## 0.16.1 - 2025-01-26

### Fixes

- Fixes incorrect URL helper exports
- Attempts to remove some circular imports

## 0.16.0 - 2025-01-26

### New helpers

#### url

- `updateUrlParameter` - Add, remove or update the value of a URL parameter.
- `removeUrlParameter` - Remove a given URL parameter if it exists.

## 0.15.0 - 2025-01-12

### New helpers

#### array

- `sortObjectsByProperty` - Sort a list of objects by a given property.
- `unique` - Return an arary containing only unique entries.

#### number

- `round` - Round a given number to the specified number of decimal places.

#### object

- `keys` - Safely retrieve the keys of an object.
- `values` - Safely retrieve the values of an object.
- `omit` - Omit the provided properties from a given object.

## 0.14.0 - 2024-11-19

### New helpers

#### string

- `StringManipulator` - A new class that allows the chaining of string methods.
- `toLowerCase` - A safe wrapper around `toLowerCase`, returning an empty string if the provided variable is not itself a string.
- `toUpperCase` - A safe wrapper around `toUpperCase`, returning an empty string if the provided variable is not itself a string.
- `trim` - Trim both sides of a string, trimming whitespace by default.
- `ltrim` - Trim the left hand side of a string, trimming whitespace by default.
- `rtrim` - Trim the right hand side of a string, trimming whitespace by default.
- `truncate` - Truncate a string, with various options for how the truncation is performed—such as preserving words.

## 0.13.0 - 2024-11-13

### New helpers

#### general

`size` - Determine the size of a variable - characters in a string, items in an array, properties in an object, or the value of a number.

#### object

`objectLength` - The number of (top level) keys in an object.

### Updates

`validateField` - No longer bails if a `required` rule is reached. We might as well be clear to users what other requirements there are at the same time.
`validateField` - `minimum_length` has been renamed to `min` and can now apply to numbers, arrays and objects.
`validateField` - `maximum_length` has been renamed to `max` and can now apply to numbers, arrays and objects.
`validateField` - Added new `in` validation to determine if the value is in a list of options.
`validateField` - Added new `not_in` validation to determine if the value is in a list of options.
`validateField` - Added new `size` validation to determine if the value is exactly `size`.
`validateField` - Added new `between` validation to determine if the value is between a `min` and `max`.

## 0.12.0 - 2024-11-11

### New helpers

#### number

- `isNumeric` - Determine whether a given value is a number, or a string containing a number.

#### form

- `validateField` - Given a field name, validation rules, and form data, validate a field's current value.

## 0.11.0 - 2024-10-28

### Updates

#### object

- `objectContains` - Now provides `include` and `exclude` options to limit the properties that are searched.

## 0.10.0 - 2024-10-25

### New helpers

#### object

- `objectContains` - Given an object (or array) and a needle, search for that needle within the object's values.

## 0.9.0 - 2024-10-23

### Updates

#### string

- `isNonEmptyString` - A new `trim` option (default: `false`) can be provided to allow the string to be trimmed before testing.

## 0.8.0 - 2024-10-16

### New helpers

#### general

- `validateOrFallback` - Given a value and validation function, ensure the value matches, or return the provided fallback.

#### number

- `clamp` - Given a value, minimum and maximum, ensure the returned value is between the extremes.

## 0.7.1 - 2024-09-06

### Updates

#### chart

- `chartColours`, `extendedColours` and `brightColours` now have dark mode colours.

## 0.7.0 - 2024-09-05

### Updates

#### chart

- `getNextColour` - Can now be provided with an alternate set of colours.
- `extendedColours` and `brightColours` - New options for chart colours.

#### array

- `getNextIndex` - Will now handle starting indexes outside of the provided array, if wrap is enabled, by wrapping as necessary.

## 0.6.0 - 2024-09-04

### New helpers

#### chart

- `getNextColour` - Given an index, retrieve the next chart colour in the list of available colours.

## 0.5.1 - 2024-09-02

### Changes

#### vue

- `runComponentMethod` - Updated the code to check for the existence of the method differently, avoiding a Vue warning around enumerating component properties.

## 0.5.0 - 2024-08-31

### New helpers

#### vue

- `runComponentMethod` - Run a method from a component (or object) if it exists.

## 0.4.0 - 2024-08-18

### New helpers

#### chart

- `chartColours` - An array of six accessible colours for use in charts.

## 0.3.1 - 2024-08-17

- `deepMerge` - Fixes an issue where if objects shared a key, but the types of their values were different, no replacement would be made.

## 0.3.0 - 2024-08-14

### New helpers

#### general

- `isFunction` - Determines if the given variable is a function

#### vue

- `isNonEmptySlot` - Determine if a slot is empty by checking its content for validity

## 0.2.0 - 2024-08-11

### New helpers

#### array

- `arrayLength` - Determines the number of items in the given array, or 0 if the input is not an array
- `head` - Get the first element in an array
- `tail` - Get the last element in an array
- `firstDefined` - Get the first non-undefined element in an array
- `lastDefined` - Get the last non-undefined element in an array
- `pluck` - Turn an array of objects into an array of the value of a property from those objects

#### object

- `deepCopy` - Recursively copy an object or array
- `deepMerge` - Recursively merge two or more objects
- `get` - Get an object's property value at a given path
- `isObject` - Determines if the given input is an object, excluding arrays and null
- `pick` - Returns an object containing only the specified properties

## 0.1.0 - 2024-08-10

### New helpers

#### array

- `getNextIndex` - Given a current index and array, determine the next available index
- `isNonEmptyArray` - Determines that the given input is both an array and has at least one item
- `pluck` - Generate an array containing the value of the given property of each of the input objects.

#### general

- `getFriendlyDisplay` - Convert a given variable into a human-readable representation of its type

#### number

- `isNumber` - Determines that the given input is a number and not NaN

#### object

- `isNonEmptyObject` - Determines that the given input is both an object (and not null, or an array), and has at least one property

#### string

- `isNonEmptyString` - Determines that the given input is both a string and has at least one character
