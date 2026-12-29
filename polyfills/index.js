import myForEach from "./array/myForEach.js";
import myMap from "./array/myMap.js";
import myFilter from "./array/myFilter.js";
import myReduce from "./array/myReduce.js";

export const polyfillsList = [myForEach, myMap, myFilter, myReduce];

function registerPolyfil(entry) {
  const { name, proto, fn } = entry;
  if (!name || !proto || typeof fn !== "function") return;

  if (!Object.hasOwn(proto, name)) {
    Object.defineProperty(proto, name, {
      value: fn,
      writable: true,
      configurable: true,
      enumerable: false,
    });
  }
}

export const entries = {};

for (const entry of polyfillsList) {
  registerPolyfil(entry);
  entries[entry.name] = entry;
}
