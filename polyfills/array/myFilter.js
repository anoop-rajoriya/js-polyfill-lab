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

export default {};
