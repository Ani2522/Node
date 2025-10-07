const fs = require('fs');
// console.log(fs);

console.log("starting");
// fs.writeFileSync('aniket.txt', 'This is Aniket Jain'); //this will create a file named aniket.txt and write 'This is Aniket Jain' in it

fs.writeFile("Node/Filee and FS Modules/aniket2.txt", "This is Aniket Jain 2", ()=>{
    console.log("done");
    fs.readFile("Node/Filee and FS Modules/aniket2.txt", (err, data)=>{
        console.log(data.toString());
    })
})

fs.appendFile("Node/Filee and FS Modules/aniket2.txt", "\nThis is Aniket Jain 3", (e,d)=>{
    console.log("append done");
});
console.log("ending");