import {testSearch} from "./testSearch.mjs";
import {testValidateQueryFilter, testValidateQueryListing, testValidateQuerySort} from "./testValidation.mjs";
import {testSearchListing} from "./testSearchListing.mjs";
import {testSummary} from "./utils.mjs";

// Search
testSearch();
testSearchListing();

// Validation
testValidateQueryFilter();
testValidateQuerySort();
testValidateQueryListing();

testSummary();
