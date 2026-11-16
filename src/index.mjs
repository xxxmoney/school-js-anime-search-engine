
import {data} from './data.mjs';
import {sanitize} from './sanitize.mjs';
import {search} from './search.mjs';

// Refer to `./tests.mjs` for testing

console.debug = () => {}; // Disable debug log

const list = sanitize(data);

const filtered = search(list, { filter: { genres: "action" }, sort: { by: "title", order: "asc" }, listing: { limit: 5, page: 2 } });

console.log(JSON.stringify(filtered, null, 2));
