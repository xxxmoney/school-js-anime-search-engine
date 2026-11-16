import {Validation} from "./types.mjs";

export class ValidationError extends Error {
    /**
     * @param {Validation} validations
     */
    constructor(...validations) {
        super(`Validation error: ${JSON.stringify(validations)}`);
    }
}
