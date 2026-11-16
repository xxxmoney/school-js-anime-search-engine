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
    if (passes) {
        console.log("\tTest passed ✅");
    } else {
        console.error("\tTest failed ❌");
    }
    console.log("\t--------------------");
}