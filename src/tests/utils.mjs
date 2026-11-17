
/** @type {Map<string, boolean>} */
const passedByTestName = new Map();

/**
 *
 * @template T
 * @param {string} name
 * @param {() => T} func
 * @param {T} expected
 */
export function testCase(name, func, expected) {
    const actual = func();
    console.log(`\t${name}`);
    console.log("\tActual: ", actual);
    console.log("\tExpected: ", expected);
    const passes = JSON.stringify(actual) === JSON.stringify(expected);
    passedByTestName.set(name, passes);
    if (passes) {
        console.log("\tTest passed ✅");
    } else {
        console.error("\tTest failed ❌");
    }
    console.log("\t--------------------");
}

export function testSummary() {
    const passedCount = Array.from(passedByTestName.values()).filter(passed => passed);
    const totalCount = passedByTestName.size;
    const allPassed = passedCount.length === totalCount;

    console.log(`Summary: ${passedCount.length}/${totalCount} passed: ${allPassed ? "✅" : "❌"}`);
}
