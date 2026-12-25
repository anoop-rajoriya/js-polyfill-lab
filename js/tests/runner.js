const suites = {};
const currentSuite = null;

// Groups tests under a single suite name
function describe(suiteName, fn) {
  if (!suites[suiteName]) {
    suites[suiteName] = [];
  }

  const prevSuite = currentSuite;
  currentSuite = suiteName;
  fn(); // Execute body to register all test() call inside
  currentSuite = prevSuite;
}

// Register a single test case inside a `describe` block
function test(testName, testFn) {
  if (!currentSuite) {
    throw new Error(
      `test ${testName} must be declared inside a describe() block`,
    );
  }

  suites[currentSuite].push({ name: testName, fn: testFn });
}

// Run all tests for single suite and returns structured suite report data
function runSuite(suiteName) {
  const tests = suites[suiteName];
  let passedCount = 0;

  const results = tests.map(({ name, fn }) => {
    const start = performance.now();

    try {
      fn();
      passedCount++;
      return {
        name,
        passed: true,
        error: null,
        durationMs: Number(performance.now() - start).toFixed(2),
      };
    } catch (err) {
      return {
        name,
        passed: false,
        error: err.message,
        durationMs: Number(performance.now() - start).toFixed(2),
      };
    }
  });

  return {
    suite: suiteName,
    total: tests.length,
    passed: passedCount,
    failed: tests.length - passedCount,
    allPassed: tests.length > 0 && passedCount === tests.length,
    results,
  };
}

// Run every registred suite
function runAllSuites() {
  const reports = {};

  for (const suiteName of Object.keys(suites)) {
    reports[suiteName] = runSuite(suiteName);
  }
  return reports;
}

// Returns names of all registred suites
function getSuiteNames() {
  return Object.keys(suites);
}
