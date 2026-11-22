//
// TUNNEL FOR TEST SUITE
// Uncomment ONE block/line to test against tests
//

// Students dont have validation
import { validateQuery } from "../validation.mjs";

// My implementation
import { search } from "../search.mjs";
import { sanitize } from "../sanitize.mjs";
import { summarize } from "../summarize.mjs";

// Student codes
// import { search, sanitize, summarize } from "../../studentCode/Albrecht.js";
// import { search, sanitize, summarize } from "../../studentCode/Barták.js";
// import { search, sanitize, summarize } from "../../studentCode/Beran.js";
// import { search, sanitize, summarize } from "../../studentCode/Cebula.js";
// import { search, sanitize, summarize } from "../../studentCode/Fiala.js";
// import { search, sanitize, summarize } from "../../studentCode/Figallová.js";
// import { search, sanitize, summarize } from "../../studentCode/Hrubý.js";
// import { search, sanitize, summarize } from "../../studentCode/Rozmarýn.js";
// import { search, sanitize, summarize } from "../../studentCode/Ryšánek.js";
// import { search, sanitize, summarize } from "../../studentCode/Stratil.js";
// import { search, sanitize, summarize } from "../../studentCode/Šelíř.js";
// import { search, sanitize, summarize } from "../../studentCode/Šturmová.js";
// import { search, sanitize, summarize } from "../../studentCode/Zaigla.js";

export { sanitize, search, summarize, validateQuery };