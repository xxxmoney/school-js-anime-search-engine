import {testSearch} from "./testSearch.mjs";
import {testValidateQueryFilter, testValidateQueryListing, testValidateQuerySort} from "./testValidation.mjs";
import {testSearchListing} from "./testSearchListing.mjs";
import {testSummary} from "./utils.mjs";
import {testSearchData} from "./testSearchData.mjs";

// Search
testSearchData();
testSearch();
testSearchListing();

// Validation
testValidateQueryFilter();
testValidateQuerySort();
testValidateQueryListing();

testSummary();
