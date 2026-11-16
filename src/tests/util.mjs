/**
 *
 * @template T
 * @param {string} name
 * @param {() => T} func
 * @param {T} expected
 */
export function testCase(name, func, expected) {
    const actual = func();
    console.log(name);
    console.log("Actual: ", actual);
    console.log("Expected: ", expected);
    const passes = JSON.stringify(actual) === JSON.stringify(expected);
    if (passes) {
        console.log("Test passed ✅");
    } else {
        console.error("Test failed ❌");
    }
    console.log("--------------------");
}