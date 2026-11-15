
import {data} from './data.mjs';
import {sanitize} from './sanitize.mjs';
import {search} from './search.mjs';

const list = sanitize(data);
//const filtered = search(list, { filter: { title: "ch", episodes: { min: 20, max: 60 }, genres: ["action"] } });
//const filtered = search(list, { filter: { genres: ["action", "drama"] } });
// const filtered = search(list, { filter: { genres: { type: "AND", values: ["action", "fantasy"] } } });
// const filtered = search(list, { filter: { genres: { type: "OR", values: ["action", "fantasy", "drama"] } } });

const filtered = search(list, { filter: { genres: { type: "AND", values: ["action", "fantasy"] } } });

console.log(JSON.stringify(filtered, null, 2));

