// spread operator: Trải phẳng

let numbers = [1,2,3,4,5];

function printNumber(a,b,c){
    console.log(a,b,c);
}

printNumber(...numbers);

let numberClone = [...numbers];

// Nếu làm như này
let clone = numbers; // clone và numbers là địa chỉ thay đổi clone sẽ thay đổi cả mảng gốc

// rest operator

// function count(numbers){
//     console.log(numbers);
// }

// count(1,2,3,4,5,6,7)// chỉ in ra 1 

function countNumber(...numbers){
    console.log(numbers);
}
countNumber(1,2,3,4,5,6,7)


