import {testCase} from "./util.mjs";
import {validateQuery} from "../validation.mjs";


export function testValidateQueryFilter() {
    console.debug = () => {}; // Disable debug log
    console.log("[testValidateQueryFilter]");

    testCase("Title null",
        () => validateQuery({ filter: { title: 22 } }),
        [{ identifier: "filter", validations: ["title"] }]
    );
}

export function testValidateQuerySort() {
    // TODO
}

export function testValidateQueryListing() {
    // TODO
}



