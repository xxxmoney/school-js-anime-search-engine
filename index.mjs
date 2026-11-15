
import {data} from './data.mjs';
import {sanitize} from './sanitize.mjs';
import {search} from './search.mjs';

// Refer to `./tests.mjs` for testing

const list = sanitize(data);

const filtered = search(list, { filter: { genres: { type: "AND", values: ["action", "fantasy"] } } });

console.log(JSON.stringify(filtered, null, 2));
