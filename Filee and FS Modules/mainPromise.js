import fs from "fs/promises"
let a = await fs.readFile("Node/Filee and FS Modules/aniket2.txt")

let b = await fs.writeFile("Node/Filee and FS Modules/aniket3.txt", "\n\nthis is a amazing file")
console.log(a.toString());
console.log(b);