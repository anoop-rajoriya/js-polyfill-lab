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

export default {};
