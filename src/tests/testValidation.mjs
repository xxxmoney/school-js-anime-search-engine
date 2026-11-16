import {testCase} from "./util.mjs";
import {validateQuery} from "../validation.mjs";


export function testValidateQueryFilter() {
    console.debug = () => {}; // Disable debug log
    console.log("[testValidateQueryFilter]");

    testCase("Title null",
        () => validateQuery({ filter: { title: null } }),
        []
    );
    testCase("Title number",
        () => validateQuery({ filter: { title: 69 } }),
        [{ identifier: "filter", validations: ["title"] }]
    );
    testCase("Id string",
        () => validateQuery({ filter: { id: "lol" } }),
        [{ identifier: "filter", validations: ["id"] }]
    );
    testCase("Id number array",
        () => validateQuery({ filter: { id: [10, 20] } }),
        []
    );
    testCase("Id string array",
        () => validateQuery({ filter: { id: ["lmao", "monka"] } }),
        [{ identifier: "filter", validations: ["id"] }]
    );

    // TODO: other test cases - min, max, type, values, etc
}

export function testValidateQuerySort() {
    // TODO
}

export function testValidateQueryListing() {
    // TODO
}



