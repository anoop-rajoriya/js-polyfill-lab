const description =
  "Creates a shallow copy of a portion of an array, filtered down to only the elements that pass the test implemented by the provided callback.";

function myFilter(callback, thisArgs) {
  if (this == null)
    throw new TypeError("Array.prototype.myFilter called on null or undefined");

  if (typeof callback !== "function")
    throw new TypeError(`${callback} is not a function`);

  const obj = Object(this); // support object like arrays
  const len = obj.length;
  const res = [];

  for (let i = 0; i < len; i++) {
    if (Object.hasOwn(obj, i)) {
      const canKeep = callback.call(thisArgs, obj[i], i, obj);
      if (canKeep) res.push(obj[i]);
    }
  }

  return res;
}

const explanation = [
  "Validate `this`: throw a TypeError if the method is called on `null` or `undefined`.",
  "Validate `callback`: throw a TypeError if `callback` is not a function.",
  "Convert `this` to an object using `Object(this)` to support array-like objects.",
  "Read `obj.length` upfront so elements pushed during iteration are ignored.",
  "Initialize an empty result array `const res = []` so the output is packed densely.",
  "Loop from `i = 0` to `len - 1` and check `Object.hasOwn(obj, i)` to skip sparse holes.",
  "Call `callback.call(thisArgs, obj[i], i, obj)` and push the original element `obj[i]` if the return value is truthy.",
  "Return the new filtered `res` array.",
];

const examples = [
  {
    name: "Even numbers",
    getValue: () => [1, 2, 3, 4, 5, 6],
    callback: (x) => x % 2 === 0,
    thisArg: undefined,
  },
  {
    name: "No elements match",
    getValue: () => [1, 2, 3],
    callback: (x) => x > 10,
    thisArg: undefined,
  },
  {
    name: "Truthy non-boolean return values",
    getValue: () => [1, 2, 3, 4],
    callback: (x) => (x > 2 ? "yes" : 0),
    thisArg: undefined,
  },
  {
    name: "Mixed falsy values",
    getValue: () => [0, "", false, null, undefined, "hi", 42],
    callback: Boolean,
    thisArg: undefined,
  },
  {
    name: "Sparse array (skips & collapses holes)",
    getValue: () => [1, , 3, , 5],
    callback: (x) => x >= 1,
    thisArg: undefined,
  },
  {
    name: "Explicit undefined (runs callback)",
    getValue: () => [1, undefined, 3],
    callback: (x) => x === undefined,
    thisArg: undefined,
  },
  {
    name: "Custom thisArg binding",
    getValue: () => [10, 20, 30, 40],
    callback: function (x) {
      return x >= this.min;
    },
    thisArg: { min: 25 },
  },
  {
    name: "Array-like object",
    getValue: () => ({ 0: 5, 1: 15, 2: 25, length: 3, extra: 100 }),
    callback: (x) => x > 10,
    thisArg: undefined,
  },
];

export default {
  name: "myFilter",
  category: "array",
  fn: myFilter,
  proto: Array.prototype,
  description,
  explanation,
  examples,
};
