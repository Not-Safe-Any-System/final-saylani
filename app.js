
function signup(){

    let obj = {
        name:"ayaan",
        fathername:"Faheem",
        class:"8"
        
    }
    // if("ayaan" =="ayaan"){
    //     console.log(true)
    // }
localStorage.setItem("user name",JSON.stringify(obj))
return JSON.parse(localStorage.getItem("user name",obj))
}

console.log(signup())


// console.log(localStorage.setItem("userData",obj))
// console.log(JSON.stringify(obj))
// console.log(localStorage.setItem("my Data",JSON.stringify(obj)))
// console.log(localStorage.getItem("my Data"))
// console.log(JSON.parse(localStorage.getItem("my Data",obj)))

// console.log(localStorage.setItem("my Data",JSON.stringify(obj)))

// function xyz(){
//     return JSON.parse(localStorage.getItem("my Data",obj))
// }
// console.log(xyz().name)


// function highOrder(cb){
// const myName = "Ayaan"
//     cb(myName)
// }
// highOrder(function(name) {
// console.log(`my name is ${name}`)
// })

