const fs = require("fs")

 
// fs.writeFile("notes.txt", "Hello World", (err)=>{
//     if(err){
//         console.log(err);
//         return;
//     }
//     console.log("success")
// })
const fs = require("fs")

// callback method


// create file
fs.writeFile("notes.txt", "Hello World", (err)=>{
    if(err){
        console.log(err);
        return;
    }
    console.log("success")
})

fs.readFile("notes.txt", (err, data)=>{
    if(err){
        console.log(err);
        return;
    }
    console.log(data)
})