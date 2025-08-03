function sum(...arr) {
    return arr.map(subArr => {
        return subArr.reduce((sum, val) => sum + val, 0);
    });
}

let result = sum([1, 2], [6, 7, 8], [12, 8]);
console.log(result); 
