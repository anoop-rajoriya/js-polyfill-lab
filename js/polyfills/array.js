function myForEach(callback, thisArgs) {
  if (this == null)
    throw new TypeError(
      "Array.prototype.myForEach called on null or undefined",
    );

  if (typeof callback !== "function")
    throw new TypeError(`${callback} is not a function`);

  const obj = Object(this); // support object like arrays
  const len = this.length;

  for (let i = 0; i < len; i++) {
    if (Object.hasOwn(obj, i)) {
      callback.call(thisArgs, obj[i], i, Array.from(obj));
    }
  }

  return undefined;
}

function myMap(callback, thisArgs) {
  if (this == null)
    throw new TypeError("Array.prototype.myMap called on null or undefined");

  if (typeof callback !== "function")
    throw new TypeError(`${callback} is not a function`);

  const obj = Object(this); // support object like arrays
  const len = this.length;
  const res = new Array(len);

  for (let i = 0; i < len; i++) {
    if (Object.hasOwn(obj, i)) {
      res[i] = callback.call(thisArgs, obj[i], i, Array.from(obj));
    }
  }

  return res;
}

function myFilter(callback, thisArgs) {
  if (this == null)
    throw new TypeError("Array.prototype.myFilter called on null or undefined");

  if (typeof callback !== "function")
    throw new TypeError(`${callback} is not a function`);

  const obj = Object(this); // support object like arrays
  const len = this.length;
  const res = [];

  for (let i = 0; i < len; i++) {
    if (Object.hasOwn(obj, i)) {
      const canKeep = callback.call(thisArgs, obj[i], i, obj);
      if (canKeep == true) res.push(obj[i]);
    }
  }

  return res;
}

function myReduce(callback, initialValue) {
  if (this == null)
    throw new TypeError("Array.prototype.myReduce called on null or undefined");

  if (typeof callback !== "function")
    throw new TypeError(`${callback} is not a function`);

  const obj = Object(this); // support object like arrays
  const len = this.length;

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

if (!Array.prototype.myForEach) {
  Array.prototype.myForEach = myForEach;
}

if (!Array.prototype.myMap) {
  Array.prototype.myMap = myMap;
}

if (!Array.prototype.myFilter) {
  Array.prototype.myFilter = myFilter;
}

if (!Array.prototype.myReduce) {
  Array.prototype.myReduce = myReduce;
}
