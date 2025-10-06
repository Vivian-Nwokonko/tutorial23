
// ARRAYS
// arrays are  used to store multiple values in a single variable
//we use a square bracket in arrays

// let fruit = [element1, element2, element3];

// let numbers = [1, 2, 3, 4];

// let mixed =  [1, 'two', true, {key: 'value'}]

// an object has both a key and a value

//array index
let fruits = ['apple', 'banana', 'cherry'];
console.log(fruits[1])

//checking the length of an array
console.log(fruits.length)

//modifying arrays
let arr = [1,2]

//adding elements to array
arr.push('3');  // adds value to the end of an array
arr.unshift(0); // adds from the start position
console.log(arr);

//removing elements
let nos = [1,2,3]
nos.pop();  // it removes the element from the back
nos.shift();  // it removes from the front
console.log(nos);


// looping through an array

let evenNumbers = [2,4,6,8];
if (evenNumbers) {
    for(let i = 0; i < evenNumbers.length; i++){
        console.log(evenNumbers[i])
    }
}else{
    console.log('even numbers are not defined')
}

evenNumbers.forEach(item=>console.log(item));