const description =
  "Creates a new array populated with the results of calling a provided callback function on every element in the calling array.";

function myMap(callback, thisArgs) {
  if (this == null)
    throw new TypeError("Array.prototype.myMap called on null or undefined");

  if (typeof callback !== "function")
    throw new TypeError(`${callback} is not a function`);

  const obj = Object(this); // support object like arrays
  const len = obj.length;
  const res = new Array(len);

  for (let i = 0; i < len; i++) {
    if (Object.hasOwn(obj, i)) {
      res[i] = callback.call(thisArgs, obj[i], i, Array.from(obj));
    }
  }

  return res;
}

const explanation = [
  "Validate `this`: throw a TypeError if the method is called on `null` or `undefined`.",
  "Validate `callback`: throw a TypeError if `callback` is not a function.",
  "Convert `this` to an object using `Object(this)` to support array-like objects.",
  "Read `obj.length` upfront so elements pushed during iteration are ignored.",
  "Pre-allocate `const res = new Array(len)` so sparse array holes and length are preserved.",
  "Loop from `i = 0` to `len - 1` and check `Object.hasOwn(obj, i)` to skip empty slots.",
  "Assign `res[i] = callback.call(thisArgs, obj[i], i, obj)` using the optional `thisArgs` context.",
  "Return the new `res` array without mutating the original array.",
];

const examples = [
  {
    name: "Numbers × 2",
    getValue: () => [1, 2, 3, 4],
    callback: (x) => x * 2,
    thisArg: undefined,
  },
  {
    name: "Empty array",
    getValue: () => [],
    callback: (x) => x * 2,
    thisArg: undefined,
  },
  {
    name: "Sparse array (preserves holes & length)",
    getValue: () => [1, , 3],
    callback: (x) => x * 2,
    thisArg: undefined,
  },
  {
    name: "Explicit undefined (runs callback)",
    getValue: () => [1, undefined, 3],
    callback: (x) => (x === undefined ? "was-undefined" : x),
    thisArg: undefined,
  },
  {
    name: "Custom thisArg binding",
    getValue: () => [1, 2, 3],
    callback: function (x) {
      return x * this.factor;
    },
    thisArg: { factor: 5 },
  },
  {
    name: "Array-like object",
    getValue: () => ({ 0: "a", 1: "b", length: 2, extra: "ignore" }),
    callback: (x) => x.toUpperCase(),
    thisArg: undefined,
  },
  {
    name: "Push during iteration (length locked)",
    getValue: () => [1, 2, 3],
    callback: (x, i, arr) => {
      if (i === 0) arr.push(99);
      return x * 2;
    },
    thisArg: undefined,
  },
  {
    name: "Callback returns nothing (undefined)",
    getValue: () => [1, 2, 3],
    callback: () => {},
    thisArg: undefined,
  },
];

export default {
  name: "myMap",
  category: "array",
  fn: myMap,
  proto: Array.prototype,
  description,
  explanation,
  examples,
};
