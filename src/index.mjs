
import {data} from './data.mjs';
import {sanitize} from './sanitize.mjs';
import {search} from './search.mjs';
import {summarize} from "./summarize.mjs";

// Refer to `./tests.mjs` for testing

console.debug = () => {}; // Disable debug log

const sanitized = sanitize(data);

// const filtered = search(sanitized, { filter: { genres: "action" }, sort: { by: "title", order: "asc" }, listing: { limit: 5, page: 2 } });
// console.log(JSON.stringify(filtered, null, 2));

const summary = summarize(sanitized, { listing: { limit: sanitized.length } });
console.log(JSON.stringify(summary, null, 2));
