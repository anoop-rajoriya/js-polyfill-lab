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

export default {};
