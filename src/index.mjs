
import {data} from './data.mjs';
import {sanitize} from './sanitize.mjs';
import {search} from './search.mjs';

// Refer to `./tests.mjs` for testing

console.debug = () => {}; // Disable debug log

const list = sanitize(data);

const filtered = search(list, { filter: { genres: { type: "OR", values: ["Mecha", "Racing"] } } });

console.log(filtered.data.map(item => item.id));
