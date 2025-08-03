const a = 5;
const arr = [1,2,3];

arr.push(4);
arr[0] = 9;
console.log(arr);

a = 10;
console.log(a);

// với const thì biến không thể được gán lại
// với const thì mảng có thể thay đổi được giá trị bên trong mảng nhưng không thể gán lại với một mảng mới (arr == [7,8,9]);


