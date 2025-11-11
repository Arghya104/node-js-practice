
// import http from "http";

// import fs from "fs";
// import url from "node:url";

// const myserver = http.createServer((req,res )=>{
//     const urlObj = new URL(req.url,"http://localhost:8000");
//     const path = urlObj.pathname;
//     const log =`${Date.now()}: ${path} New Req Recived\n`
//     if(path==="/favicon.ico"){
//         return res.end();
//     }
//     const myUrl=url.parse(req.url);
//     console.log(myUrl);
//     fs.appendFile("log.txt",log,(error,data)=>{

//         switch(path){
//             case "/":
//                 res.end("hello from main page");
//                 break;
//             case "/about":
//                 res.end("hello from about page");
//                 break;
//             default:
//         }

//         // if(error){
//         //     console.log(error);
//         // }else{
//         //     console.log(data);
//         // }
//     });

// });

// myserver.listen(8000,()=>console.log("server is running on port 8000"));




// import http from "http";
// import fs from "fs";
// const myserver = http.createServer((req,res)=>{
//     const urlObj = new URL(req.url,"http://localhost:8000");
//     const path = urlObj.pathname;
//     const log =`${Date.now()}:${path}New Req Recived\n`
//     if(path==="/favicon.ico"){
//         return res.end();
//     }
//     fs.appendFile("log.txt",log,(error,data)=>{
//         switch(path){
//             case "/":
//                 res.end("hello from main page");
//                 break;
//             case "/about":
//                 res.end("hello from about page");
//                 break;
//             default:
//                 res.end("404 Not Found");
//                 break;
//         }
//     });
// });
// myserver.listen(8000,()=>console.log("server is running on port 8000"));