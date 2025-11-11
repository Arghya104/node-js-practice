// const getdata = ((data,nextdata)=>{
//     setTimeout(()=>{
//         console.log(data)
//         if (nextdata)
//             nextdata();
//     },2000);
// })

// getdata(1,()=>{
//     getdata(2,()=>{
//         getdata(3,()=>{
//             getdata(4,()=>{
//                 console.log("done")
//             })
//         })
//     })
// })



// let promisee =new Promise((resolve,reject)=>{
//     console.log(10);
//     resolve("error")

// })


// const getName = ((data, nextdata) => {
//     return promise = new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log(data)
//             if (nextdata)
//                 nextdata();
//         resolve("done")
//         }, 1000);

//     })
// })

// getName(10)
//  .then((msg) => console.log("succeed:",msg))


// const getPromise = () => {

//     return new Promise((resolve, reject) => {
//         console.log("hi");
//         resolve(100);
//     });
// };

// const promise = getPromise();

// promise.then((res)=>{
//     console.log("Succeed:",res);
// });

// const getdata = (data) => {
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             console.log(data);
//             resolve("all okk");
//         }, 2000);

//     });

// };

// // p1 = getdata();

// getdata(1)
//     .then((res) => {
//         return getdata(2);
//     })
//     .then((res)=>{
//         return getdata(3);
//     })
//     .then((res)=>{
//         console.log("succeeded:",res);
//     })



// const getdata = ((data) => {

//     return new Promise((resolve, reject) => {

//         setTimeout(() => {

//             console.log(data)
//             resolve("status_code:200")
            
//         }, 2000);
        

//     });

// });

// getdata(1)
//     .then((res)=>{
//         return getdata(2);
//     })

//     .then((res)=>{
//         return getdata(3);
//     })
//     .then((res)=>{
//         return getdata(4);
//     })
//     .then((res)=>{
//         return console.log("success:",res)
//     })



// function getdata(dataID){
//     return new Promise ((resolve,reject) =>{
//         setTimeout(()=>{
//             console.log(dataID);
//             resolve("done")
//         },2000)
//     });
// }

// async function getprevdata (dataID) {
//     await getdata(2)
//     await getdata(3)

// }
// getprevdata()


// const getdata = ((data) => {
//     return new Promise((resolve,reject)=>{

//         setTimeout(() => {
//             console.log(data)
//         }, 2000);

//     });
// });


// const calling_data = ( async()=>{
//     await getdata(1);
//     await getdata(2);
// })

// calling_data()



// const getdata =(data)=>{
//     return new Promise((resolve,reject)=>{
//         setTimeout(() => {
//            console.log(data) 
//            resolve("status:200")
//         },2000);
//     })
// }

// const datafetching =async()=>{
//     let res;
//     res=await getdata(1);
//     res=await getdata(2);
//     console.log("done",res)
// }

// datafetching()

//////////////////////////////////////////////////////////////////////////////////////////////////////////////

// function countChars(str) {
//     let obj = {};
//     for (let ch of str) obj[ch] = (obj[ch] || 0) + 1;
//     return obj;
//   }
//   console.log(countChars("banana")); // { b:1, a:3, n:2 }

  /*--------------------------------------------------------------------------------------*/
//   function areAnagrams(a, b) {
//     return a.split('').sort().join('') === b.split('').sort().join('');
//   }
//   console.log(areAnagrams("listen", "silent")); // true
  /*--------------------------------------------------------------------------------------*/
//   function flatten(arr) {
//     return arr.flat(Infinity);
//   }
//   console.log(flatten([1, [2, [3, 4]], 5])); // [1,2,3,4,5]
  


  // const raj1={
  //   name:"raj",
  //   age:20,
  //   city:"delhi",
  //   country:"india",
  //   email:"raj@gmail.com",
  //   phone:1234567890,
  //   address:{
  //     street:"123 main st",
  //     city:"new york",
  //     state:"ny",
  //     zip:10001
  //   }
  // };
  // export default raj1;
  