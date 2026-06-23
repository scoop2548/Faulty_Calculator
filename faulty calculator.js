

// + -> - 
// * -> +
// - -> /
// / -> **
// 10%criteria - fault only occurs only if one or both of the randomly generated numbers are <0.1


                                                            // ----FAULTY CALCULATOR----



let a = Math.random()
let b = Math.random()
console.log ("the two random numbers are :", a , b)

const prompt = require('prompt-sync')();
let c = prompt ("enter any operation (+,*,-,/):")


if(a>0.1 && b>0.1){

    if(c== "+"){
    console.log("the answer is : ",a+b)
}
else if(c== "*"){
    console.log("the answer is : ", a*b)
}
else if(c== "-"){
    console.log("the answer is : ",a-b)
}
else if(c== "/"){
    console.log("the answer is : ",a/b)
}
else {
    console.log("invalid input")
}

}


else if(a<0.1 && b>0.1){

   if(c== "+"){
    console.log("the answer is : ",a-b)
}
else if(c== "*"){
    console.log("the answer is : ", a+b)
}
else if(c== "-"){
    console.log("the answer is : ",a/b)
}
else if(c== "/"){
    console.log("the answer is : ",a**b)
}
else {
    console.log("invalid input")
}

}




else if(a>0.1 && b<0.1){

 if(c== "+"){
    console.log("the answer is : ",a-b)
}
else if(c== "*"){
    console.log("the answer is : ", a+b)
}
else if(c== "-"){
    console.log("the answer is : ",a/b)
}
else if(c== "/"){
    console.log("the answer is : ",a**b)
}
else {
    console.log("invalid input")
}

}



else{


 if(c== "+"){
    console.log("the answer is : ",a-b)
}
else if(c== "*"){
    console.log("the answer is : ", a+b)
}
else if(c== "-"){
    console.log("the answer is : ",a/b)
}
else if(c== "/"){
    console.log("the answer is : ",a**b)
}
else {
    console.log("invalid input")
}

}
