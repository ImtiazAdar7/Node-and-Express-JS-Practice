const fileModule = require('fs');
function exceptionHandle(err){
    if(err){
        console.log("Error Occured", err);
    }
    else{
        console.log("Done successfully");
    }
}
// write file

// fileModule.writeFile("imtiaz's basic file", "Hi guys I am Imtiaz Ahmed\nI am learning Node JS's File System", exceptionHandle);

// append file

// fileModule.appendFile("imtiaz's basic file", "\nMy Email: imtiazadarofficial@gmail.com", exceptionHandle);

// read file

// fileModule.readFile("imtiaz's basic file", "utf-8", (err, data)=>{
//     if(err){
//         console.log("There is some error!", err);
//     }
//     else{
//         console.log("File has been found!\n");
//         console.log(data);
//     }
// });

// file rename

// fileModule.rename("imtiaz's basic file", "imtiaz's detailed file", exceptionHandle);


// delete file

// fileModule.unlink("imtiaz's detailed file", exceptionHandle);

// fileModule.writeFile("demo1", "just for searching", exceptionHandle);
// search file
fileModule.exists("demo1", (check)=>{
    if(check){
        console.log("found!");
    }
    else{
        console.log("not found!");
    }
});