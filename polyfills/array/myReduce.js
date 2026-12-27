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

export default {};
