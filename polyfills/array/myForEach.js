const description =
  "Executes a provided callback function once for each array element in ascending order and returns undefined.";

function myForEach(callback, thisArgs) {
  if (this == null)
    throw new TypeError(
      "Array.prototype.myForEach called on null or undefined",
    );

  if (typeof callback !== "function")
    throw new TypeError(`${callback} is not a function`);

  const obj = Object(this); // support object like arrays
  const len = obj.length;

  for (let i = 0; i < len; i++) {
    if (Object.hasOwn(obj, i)) {
      callback.call(thisArgs, obj[i], i, obj);
    }
  }

  return undefined;
}

const explanation = [
  "Validate `this`: throw a TypeError if the method is called on `null` or `undefined`.",
  "Validate `callback`: throw a TypeError if `callback` is not a function.",
  "Convert `this` to an object using `Object(this)` to support array-like objects.",
  "Read `obj.length` upfront so elements pushed during iteration are ignored.",
  "Loop from `i = 0` to `len - 1` using a numeric `for` loop.",
  "Check `Object.hasOwn(obj, i)` to skip sparse array holes while still visiting explicit `undefined`.",
  "Invoke `callback.call(thisArgs, obj[i], i, obj)` with the optional `thisArgs` context.",
  "Return `undefined` after the loop finishes.",
];

const examples = [
  {
    name: "Basic iteration",
    getValue: () => [10, 20, 30],
    callback: (val, i) => `${i}:${val}`,
    thisArg: undefined,
  },
  {
    name: "Empty array (runs 0 times)",
    getValue: () => [],
    callback: (val) => val,
    thisArg: undefined,
  },
  {
    name: "Sparse array (skips holes)",
    getValue: () => [1, , 3],
    callback: (val, i) => `${i}:${val}`,
    thisArg: undefined,
  },
  {
    name: "Explicit undefined (does not skip)",
    getValue: () => [1, undefined, 3],
    callback: (val, i) => `${i}:${String(val)}`,
    thisArg: undefined,
  },
  {
    name: "Custom thisArg binding",
    getValue: () => [1, 2, 3],
    callback: function (val) {
      return val * this.factor;
    },
    thisArg: { factor: 10 },
  },
  {
    name: "Array-like object (ignores extra keys)",
    getValue: () => ({ 0: "a", 1: "b", length: 2, extra: "ignore" }),
    callback: (val, i) => `${i}:${val}`,
    thisArg: undefined,
  },
  {
    name: "Push during iteration (length locked)",
    getValue: () => [1, 2, 3],
    callback: (val, i, arr) => {
      if (i === 0) arr.push(99);
      return val;
    },
    thisArg: undefined,
  },
  {
    name: "Delete future index during iteration",
    getValue: () => [1, 2, 3],
    callback: (val, i, arr) => {
      if (i === 0) delete arr[2];
      return val;
    },
    thisArg: undefined,
  },
];

export default {
  name: "myForEach",
  category: "array",
  fn: myForEach,
  proto: Array.prototype,
  description,
  explanation,
  examples,
};
