// Helper function to display value nicely
function formateValue(val) {
  if (val === undefined) return "undefined";
  if (typeof val === "function")
    return `[Function: ${val.name || "anonymous"}]`;
  try {
    return JSON.stringify(val);
  } catch (error) {
    return String(val);
  }
}

export const assert = {
  // Strict equality checker for primitive values and references
  strictEqual(actual, expected, message) {
    if (!Object.is(actual, expected)) {
      throw new Error(
        message ||
          `Expected ${formateValue(expected)}, but got ${formateValue(actual)}`,
      );
    }
  },
  // Method which do deep comparison for arrays and plain objects
  deepStrictEqual(actual, expected, message) {
    const a = formateValue(actual);
    const e = formateValue(expected);

    if (a !== e) {
      throw new Error(message || `Expected ${e}, but got ${a}`);
    }
  },
  // Method which check boolean values truthiness
  // like `!(1 in result)` or `result !== input`)
  ok(value, message) {
    if (!value) {
      throw new Error(
        message || `Expected truthy value, but got ${formateValue(value)}`,
      );
    }
  },
  // Method which do error verification
  // like checking that bad inputs throw right error type
  throws(fn, ErrorType = Error, message) {
    let threw = false;
    let coughtError = null;

    try {
      fn();
    } catch (error) {
      threw = true;
      coughtError = error;
    }

    if (!threw) {
      throw new Error(
        message ||
          `Expected function to throw ${ErrorType.name}, but it did not throw`,
      );
    }

    if (!(coughtError instanceof ErrorType)) {
      throw new Error(
        message ||
          `Expected ${ErrorType.name}, but got ${coughtError.name}: ${coughtError.message}`,
      );
    }
  },
};
