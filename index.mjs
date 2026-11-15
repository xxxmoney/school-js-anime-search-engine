
import {data} from './data.mjs';
import {sanitize, search} from './search.mjs';

const list = sanitize(data);
const filtered = search(list, { filter: { title: "ch", episodes: { min: 20, max: 60 }, genres: ["action"] } });

console.log(JSON.stringify(filtered, null, 2));
