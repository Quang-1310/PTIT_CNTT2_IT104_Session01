let result = (arr1,arr2,index) =>{
        if (index < 0 || index > arr1.length) {
        console.log("Vị trí chèn không hợp lệ.");
        return;
    }

    let arr = [...arr1.slice(0,index), ...arr2, ...arr1.slice(index)];
    console.log(arr);
    return arr;
}

result([1, 2, 3, 7, 8], [4, 5, 6], 3);


result(['a', 'b', 'e', 'f'], ['c', 'd'], 2);