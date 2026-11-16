
import {data} from './data.mjs';
import {sanitize} from './sanitize.mjs';
import {search} from './search.mjs';

// Refer to `./tests.mjs` for testing

console.debug = () => {}; // Disable debug log

const list = sanitize(data);

const filtered = search(list, { filter: { id: [1, 3, 8] }, sort: { by: "title", order: "asc" } });

console.log(JSON.stringify(filtered));
