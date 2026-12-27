const description =
  "Executes a reducer callback on each element of the array in order, passing in the return value from the preceding calculation to produce a single output value.";

function myReduce(callback, initialValue) {
  if (this == null)
    throw new TypeError("Array.prototype.myReduce called on null or undefined");

  if (typeof callback !== "function")
    throw new TypeError(`${callback} is not a function`);

  const obj = Object(this); // support object like arrays
  const len = obj.length;

  let k = 0;
  let accumulator = null;

  if (arguments.length >= 2) {
    accumulator = initialValue;
  } else {
    while (k < len && !Object.hasOwn(obj, k)) {
      k++;
    }

    if (k >= len)
      throw new TypeError("Reduce of empty array with no initial value");

    accumulator = obj[k];
    k++;
  }

  for (; k < len; k++) {
    if (Object.hasOwn(obj, k)) {
      accumulator = callback(accumulator, obj[k], k, obj);
    }
  }

  return accumulator;
}

const explanation = [
  "Validate `this`: throw a TypeError if the method is called on `null` or `undefined`.",
  "Validate `callback`: throw a TypeError if `callback` is not a function.",
  "Convert `this` to an object using `Object(this)` and read `obj.length` upfront.",
  "If `arguments.length >= 2`, use `initialValue` as the starting `accumulator` (even if falsy like `0`, `''`, or `false`) and start at index `0`.",
  "If `initialValue` is omitted, skip leading sparse holes with a `while` loop to find the first existing element; throw a TypeError if none exist.",
  "Set `accumulator = obj[k]` and increment `k` so the main loop starts at the next element.",
  "Loop from `k` to `len - 1`, skipping holes with `Object.hasOwn(obj, k)`, and assign `accumulator = callback(accumulator, obj[k], k, obj)`.",
  "Return the final `accumulator` value.",
];

const examples = [
  {
    name: "Sum with initial value",
    getValue: () => [1, 2, 3, 4],
    callback: (acc, val) => acc + val,
    initialValue: 10,
  },
  {
    name: "Sum without initial value",
    getValue: () => [1, 2, 3, 4],
    callback: (acc, val) => acc + val,
  },
  {
    name: "Falsy initialValue (0)",
    getValue: () => [1, 2, 3],
    callback: (acc, val) => acc + val,
    initialValue: 0,
  },
  {
    name: "Empty array with initialValue (runs 0 times)",
    getValue: () => [],
    callback: (acc, val) => acc + val,
    initialValue: 100,
  },
  {
    name: "Single element without initialValue (runs 0 times)",
    getValue: () => [42],
    callback: (acc, val) => acc + val,
  },
  {
    name: "Leading sparse holes without initialValue",
    getValue: () => [, , 42],
    callback: (acc, val) => acc + val,
  },
  {
    name: "Middle sparse holes skipped",
    getValue: () => [1, , 3, , 5],
    callback: (acc, val) => acc + val,
  },
  {
    name: "Explicit undefined treated as real element",
    getValue: () => [undefined, 2],
    callback: (acc, val) => `${acc}-${val}`,
  },
  {
    name: "Array-like object",
    getValue: () => ({ 0: 2, 1: 3, 2: 4, length: 3, extra: 10 }),
    callback: (acc, val) => acc * val,
    initialValue: 1,
  },
];

export default {
  name: "myReduce",
  category: "array",
  fn: myReduce,
  proto: Array.prototype,
  description,
  explanation,
  examples,
};
