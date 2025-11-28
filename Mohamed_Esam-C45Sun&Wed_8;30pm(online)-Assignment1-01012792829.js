// 1- Convert the string "123" to a number and add 7


let strNum = "123";

let conNum = Number(strNum);

let result = conNum + 7;

console.log(result);

//2-Check if the given variable is falsy and return "Invalid" if it is
let variable = 0;
if (!variable) {
  console.log("Invalid");
}
//3-Use for loop to print all numbers between 1 and 10, skipping even numbers using continue

for (let i=0;i<=10;i++){
  if (i%2===0){
    continue;
  }
  console.log(i);
}
// 4-Create an array of numbers and return only the even numbers using filter method
let numbers = [1, 2, 3, 4, 5];
let evenNumbers = numbers.filter((num) => {
  return num % 2 === 0;
});
console.log(evenNumbers);
// 5- Use the spread operator to merge two arrays, then return the merged array. 
let arr1 =[1, 2, 3]
let arr2 =[4, 5, 6]

let mergedArray =[...arr1,...arr2]
console.log(mergedArray);
//6-Use a switch statement to return the day of the week given a number (1 = Sunday …., 7 = Saturday)

let dayNum = 2;

switch(dayNum){
    case 1:
        console.log("Sunday");
        break;
    case 2:
        console.log("Monday");
        break;
    case 3:
        console.log("Tuesday");
        break;
    case 4:
        console.log("Wednesday");
        break;
    case 5:
        console.log("Thursday");
        break;
    case 6:
        console.log("Friday");
        break;
    case 7:
        console.log("Saturday");
        break;
    default:
        console.log("Invalid");
}

//7-Create an array of strings and return their lengths using map method

const strArr= ["a", "ab", "abc"];

const lengths=strArr.map((str)=>str.length)
console.log(lengths);

//8- Write a function that checks if a number is divisible by 3 and 5. 

const isDivisible = function (num){
    if(num % 3 ===0 && num % 5 ===0){
       return "Divisible by both"}
    else{
       return "Not Divisible by both"}
    
    
}
console.log(isDivisible(15));
// 9-Write a function using arrow syntax to return the square of a number
const square = (num) => num * num;
console.log(square(5));

//10-Write a function that destructures an object to extract values and returns a formatted string.

const person = {
    name: "jhon",
    age: 25,
}

const formatUser = ({name, age})=>{
    return `${name} is ${age} years old`;
}

console.log(formatUser(person));

//11. Write a function that accepts multiple parameters (two or more) and returns their sum. 

function sum(...numbers) {
  let total = 0;
  for(let i = 0;i<numbers.length;i++){
    total += numbers[i];
  }
  return total;
}
console.log(sum(1, 2, 3, 4)); // Output: 10
// 12. Write a function that returns a promise which resolves after 3 seconds with a 'Success' message

 function daylayedSuccess() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Success");
        }, 3000);
    });
}
daylayedSuccess().then((message) => console.log(message));

//13. Write a function to find the largest number in an array.

const findLargestNumber = (arr) => {
    
    let largest=arr[0];
    for(let i=1;i<arr.length;i++){
       if(arr[i]>largest){
        largest=arr[i];
       }
    }
    return largest;
}
const largestNum=findLargestNumber([1, 3, 7, 2, 4]);
console.log(largestNum);
// 14. Write a function that takes an object and returns an array containing only its keys. 

const getObjectKeys = (obj) => {
    return Object.keys(obj);
}
console.log(getObjectKeys({name: "John", age: 30}));
//15. Write a function that splits a string into an array of words based on spaces
const splitStringIntoWords = (str) => {
    return str.split(" ");
}
console.log(splitStringIntoWords("The quick brown fox"));


// #region B. Part 2: Essay Questions (2.5 Grade):

 
// 1. What is the difference between forEach and for...of? When would you use each? (0.5 Grade)
//
// forEach: هي دالة (method) متاحة على مصفوفات JavaScript، تعمل فقط مع المصفوفات، ولا يمكن إيقافها أو استخدام break أو continue داخلها. تستخدم لتنفيذ دالة رد نداء (callback) على كل عنصر
// for...of: حلقة تكرار عامة للعمل مع أي كائن قابل للتكرار (Iterable)، مثل المصفوفات والسلاسل والمجموعات (Sets). تستخدم عندما تحتاج إلى التحكم في التدفق (مثل الإيقاف باستخدام break) أو التكرار على بنى بيانات غير مصفوفة.




// 2. What is hoisting and what is the Temporal Dead Zone (TDZ)? Explain with examples. (0.5 Grade) 
// Hoisting (الرفع): هي آلية في JavaScript يتم فيها رفع تصريحات المتغيرات  والدوال إلى أعلى  (Scope) قبل تنفيذ الكود، مما يتيح استخدامها قبل التصريح بها (مع ترك القيمة undefined للمتغيرات).
// مثال على الرفع:
console.log(x); // undefined
var x = 5;
// المنطقة الميتة المؤقتة (TDZ): هي منطقة زمنية لا يمكن الوصول فيها إلى المتغيرات المصرح بها باستخدام let و const بعد رفعها وقبل أن يتم تهيئة قيمتها الفعلية في الكود. محاولة الوصول إليها تسبب خطأ.
// مثال على TDZ:
// console.log(y); 
let y = 10;

//3. What are the main differences between == and ===? (0.5 Grade)
/*
==: تقارن بين قيمتين.

=== : تقارن بين قيمتين ونوعيهما
*/
// 4. Explain how try-catch works and why it is important in async operations. (0.5 Grade)
/*
تسمح try-catch بتنفيذ كود قد يسبب خطأ داخل كتلة try، وفي حال حدوث خطأ،
 يتم التقاطه ومعالجته داخل كتلة catch دون إيقاف البرنامج.

في العمليات غير المتزامنة (async)، try-catch مهم لأنه يسمح بالتعامل مع الأخطاء التي قد تحدث أثناء تنفيذ العمليات غير المتزامنة، مما يحسن من استقرار التطبيق وتجربة المستخدم.

 */

//5. What’s the difference between type conversion and coercion? Provide examples of each. (0.5 Grade)
// Type Conversion: هي عملية تحويل نوع البيانات بشكل صريح بواسطة المبرمج باستخدام دوال مثل Number() أو String().
// مثال على التحويل الصريح:
let numStr = "123";
let num = Number(numStr);
console.log(num);
// Coercion: هي عملية تحويل نوع البيانات بشكل ضمني بواسطة JavaScript أثناء العمليات الحسابية أو المقارنات.
// مثال على التحويل الضمني:
let resultCoercion = 5 - "2";
console.log(resultCoercion); 

//#endregion