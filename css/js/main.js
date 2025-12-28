// console.log("hello meedo")


// var name="ahmed";
// console.log(typeof name)


// let ggg= 22;
// console.log(typeof ggg)


// const country="egypt";
// console .log(typeof country)


// console.log("bebo")

 

// const cr= true;
// console.log(typeof cr)



// var found;
// console.log(found)
// console.log(typeof found)




// var br=null;
// console.log(br);

// console.log(document.getElementById('ffff'))
// console.log(typeof br);

// var  firstName= prompt("enter your first name");
// console.log("your first name is :" + firstName);







// let bbb="ali";
// console.log(bbb, typeof bbb)


// let age = 25;
// console.log(age, typeof age);

// let isStudent = true;
// console.log(isStudent, typeof isStudent);








// console.log("*****************************")



// var a=12;
// var b=4;

// console.log(a % b)




// console.log("*****************************")







// var c=74;
// console.log(c)

// c++
// console.log(c)








// let x = 5;
// console.log(x += 3);
// console.log(x -= 3);
// console.log(x *= 3);
// console.log(x /= 3);
// console.log(x %= 3);






// let academy = "kimit academy",
//   academylocation =  "nasr city";
// console.log(academy.length)  







// let degree =8;
// let  = degree 
// console.log(); 





// var scor=73;
// if (scor>90) console.log("a")
//     else if(scor > 80 && scor< 89 ) {console.log("p")}
//     else if(scor >70 && scor< 79) {console.log("c")}
//     else if(scor >60 && scor< 69) {console.log("d")}
//     else if(scor <60 ) {console.log("f")}






// var c=["medo","ali","yara"]


// for (let index = 0; index < c.length; index++) {
//     const element = c[index];
//     console.log(element)
// }


// var d= [1,2,3,4,5,6,7];
// result=0

// for (const c of d) {
//     // console.log(d)
//    result +=Element
// }
// console.log(result)

// ************************








// set

const mySet = new Set([1,2,3,4,22]);
console.log(mySet)

mySet.delete(4);

console.log(mySet)
console.log(mySet.size)
console.log(mySet.has(2))
console.log(mySet)
console.log(mySet.has(22))
console.log(typeof mySet)


console.log("*****************************")



// Object
var car = {
    model :2025,
      name :"marcedes",
    contry :"egypt",
    ddddd :"ffff",
    llllll :"ooooo",
    oooo : false,
    owner: {
        firstName:"ahmed",
        lastName: "mohamed"
    },
    previous:[1,2,3,4,5]
}
console.log(car)
console.log(car["model"])


console.log(car["contry"])


console.log(car.owner.firstName)

console.log(car["previous"][2])


console.log(Object())





console.log("*************************")


// Map

const myMap =  new Map();
myMap.set("key1",1)
myMap.set("key2",2)
myMap.set(50,30)
console.log(myMap)
console.log(myMap.get(50))



console.log("********************************")



// loop

var a = 0;
while (a<=10){
    console.log(a)
    a+=2
}

console.log(a)


console.log("**********************")


let u = 1
do {
    console.log(u)
    u++;

} while (u <= 10)






 console.log("**********************")

var employees = ["ahmed", "ali","nour"]

for (let index = 0; index <employees.length;index++) {
    const element = employees[index];
    employees[0]
    employees[1]  
    employees[2] 
    console.log(element)
}


var a =1;

switch(a){
    case 1:
        console.log("saterday")
        break;
    case 2:
        console.log("sunday")
        break;
    case 3:
        console.log("monday")
        break;
    case 4:
        console.log("tuthday")
        break;
    case 5:
        console.log("winesday")
        break;
    case 6:
        console.log("teuthday")
        break;
    case 7:
        console.log("frayday")
        break;
     default:
        console.log("no")
        break;


}




const arr = [1,2,3,4,5,6,7];
const evens = []
 let i= 0;
 while (i < arr.length){
     if (arr[i] %2  ===0){
     evens . push(arr [i]);
    }
    i++;
}

console.log(evens) 










let celsius = 30;
let fahrenheit = celsius * 9/5 + 32;
console.log(`${celsius}°C = ${fahrenheit}°F`);







let x = 5;
function outer() {
let x = 10;
if (true) {
let x = 20;
console.log(x);
}
console.log(x);
}
outer();
console.log(x);