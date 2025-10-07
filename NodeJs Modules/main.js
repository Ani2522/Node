//nodemon is used to automatically restart the server when file changes in the directory are detected

// const http = require('node:http');

// const fs = require('fs'); //importing through require() is called CommonJS Modules, this is imported synchronously


// import http from "http"; //importing through import is called ES6 Modules, this is imported asynchronously

import {a,b,c} from "./named_and_default_export.js"; //importing through import is called ES6 Modules, this is imported asynchronously

console.log(a,b,c);
// console.log(a,b,c,d,e); //this will give error as d and e are not imported

import obj from "./named_and_default_export.js"; //default import
console.log(obj.x, obj.y);

// import require_example from "./require_module.js"; //importing through require() is called CommonJS Modules, this is imported synchronously
// console.log(require_example);

