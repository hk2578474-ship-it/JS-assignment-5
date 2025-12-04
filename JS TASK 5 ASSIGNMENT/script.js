// Q1.check if two numbers are equal using ==.
let a = 10;
let b = 10;
if (a == b){
    console.log("Q1 : a and b are equal");
} else {
    console.log("Q1 : a and b are not equal");
}

// Q2.check if two strings are not equal.
let str1 = "hello";
let str2 = "world";
if (str1 !== str2){
    console.log("Q2 : strings are not equal");
} else {
    console.log("Q2 :strings are equal");
}

// Q3. check if a number is grater than 50.
let num = 60;
if (num > 50){
    console.log("Q3 :number is than 50");
} else {
    console .log("Q3 :number is NOT greater than 50");
}

// Q4.check if age is >= 18.
let age = 20;
if (age >= 18){
    console.log("Q4 :adult");
} else {
    console.log(" Q4 :NOT adult");
}
// Q5.check if temperature is less than 10.
let temp = 8;;
if (temp < 10){
    console.log("Q5 : temperature is less than 10");
} else {
    console.log("Q5 : temperature is not less than 10");
}
// Q6. compare two numbers and show the smallest. 
let x = 14;
let y = 27;
if (x < y){
    console.log("Q6 : smallest is: " + x);
} else {
    console.log("Q6 : smallest is: " + y);
}
// Q7. check if score is between 0 and 100 (inclusive).
let score = 85;
if (score >= 0 && score <= 100){
    console.log("Q7 : Valid score");
} else {
    console.log("Q7 : Invalid score");
}
// Q8. check if two numbers have same remainder when divided by 2.
let n1 = 7;
let n2 = 11;
if (n1 % 2 === n2 % 2) {
    console.log("Q8. : both Numbers are either even or add");
} else {
    console.log("Q8 : Numbers are different");
}
// Q9. club entry using AND (&&).
let personAge = 20;
let hasID = true;
if (personAge >= 18 && hasID === true){
    console.log("Q9 : Allowed");
} else {
    console.log("Q9 NOT Allowed");
} 

// Q10. check if a number is 0 OR more than 100 (||).
let num2 = 0;
if (num2 === 0 || num2 > 100){
    console.log ("Q10 : Condition True");
} else {
     console.log("Condition False");

}
   
