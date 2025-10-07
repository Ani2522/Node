//to initialize npm use : npm init to make a package.json file
// npm i slugify to install slugify package in node_modules
// to create node modules folder use : npm install, this will install all the packages mentioned in package.json

//slugify is what you see in the url when you search something on a website without any spaces

var slugify = require('slugify');
let a = slugify('some string')
console.log(a);

const b = slugify('some string', '_');
console.log(b);