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

if (!Array.prototype.myForEach) {
  Array.prototype.myForEach = myForEach;
}
if (!Array.prototype.myMap) {
  Array.prototype.myMap = myMap;
}
