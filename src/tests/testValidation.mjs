import {testCase} from "./utils.mjs";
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
    testCase("Id min max strings",
        () => validateQuery({ filter: { id: { min: "Over the", max: "rainbow" } } }),
        [{ identifier: "filter", validations: ["id"] }]
    );
    testCase("Id min max",
        () => validateQuery({ filter: { id: { min: 10, max: 20 } } }),
        []
    );
    testCase("Id complex OR string",
        () => validateQuery({ filter: { id: { type: "OR", values: ["over", "the", "rainbow"] } } }),
        [{ identifier: "filter", validations: ["id"] }]
    );
    testCase("Id complex OR",
        () => validateQuery({ filter: { id: { type: "OR", values: [10, 20] } } }),
        []
    );
    testCase("Genres complex AND number",
        () => validateQuery({ filter: { genres: { type: "AND", values: [10, 20] } } }),
        [{ identifier: "filter", validations: ["genres"] }]
    );
    testCase("Genres complex AND",
        () => validateQuery({ filter: { genres: { type: "AND", values: ["action", "racing"] } } }),
        []
    );
}

export function testValidateQuerySort() {
    // TODO
}

export function testValidateQueryListing() {
    // TODO
}



