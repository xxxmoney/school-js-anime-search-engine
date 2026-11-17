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
    console.debug = () => {}; // Disable debug log
    console.log("[testValidateQuerySort]");

    testCase("By number",
        () => validateQuery({ sort: { by: 69 } }),
        [{ identifier: "sort", validations: ["by"] }]
    );
    testCase("By string",
        () => validateQuery({ sort: { by: "title" } }),
        []
    );
    testCase("Order number",
        () => validateQuery({ sort: { order: 69 } }),
        [{ identifier: "sort", validations: ["order"] }]
    );
    testCase("Order string",
        () => validateQuery({ sort: { order: "asc" } }),
        []
    );
}

export function testValidateQueryListing() {
    console.debug = () => {}; // Disable debug log
    console.log("[testValidateQueryListing]");

    testCase("Page string",
        () => validateQuery({ listing: { page: "et" } }),
        [{ identifier: "listing", validations: ["page"] }]
    );
    testCase("Page number",
        () => validateQuery({ listing: { page: 9 } }),
        []
    );
    testCase("Limit string",
        () => validateQuery({ listing: { limit: "tu" } }),
        [{ identifier: "listing", validations: ["limit"] }]
    );
    testCase("Limit number",
        () => validateQuery({ listing: { limit: 11 } }),
        []
    );
}



