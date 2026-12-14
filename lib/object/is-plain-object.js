/**
 * @helper isPlainObject
 * @category Object
 * @signature isPlainObject(variable: any)
 * @description
 * Determine whether `variable` is a plain object: an object literal or
 * `JSON.parse` result from any JavaScript realm, such as a `node:vm` context or
 * an iframe, or an object with a null prototype, such as `Object.create(null)`.
 * Arrays, class instances, built-ins such as `Date` and `Map`, and objects
 * created with `Object.create({})` are not plain. The check accepts a prototype
 * that is `null` or has no prototype of its own, as is true of
 * `Object.prototype` in every realm.
 *
 * @param  {any}  variable
 *     The value to check.
 *
 * @returns  {boolean}
 *     Whether the value is a plain object.
 *
 * @example
 * isPlainObject({ property: "value" }); // true
 * isPlainObject(Object.create(null)); // true
 * isPlainObject(["A", "B", "C", "D"]); // false
 * isPlainObject(new Date()); // false
 * isPlainObject(null); // false
 */
export function isPlainObject(variable) {
	if (variable === null || typeof variable !== "object" || Array.isArray(variable)) {
		return false;
	}

	// The prototype of `variable`. A plain object's prototype is null, or is
	// Object.prototype from some realm, which has no prototype of its own.
	const prototype = Object.getPrototypeOf(variable);

	return prototype === null || Object.getPrototypeOf(prototype) === null;
}
