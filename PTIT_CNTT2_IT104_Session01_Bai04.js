let number = prompt("Nhập số cần kiểm tra");

let checkParity = (number) => {
    if(isNaN(number)){
        console.log(`${number} not is number`);
    }
    else if(number % 2 == 0){
        console.log(`${number} is even`);
    }
    else{
        console.log(`${number} is odd`);
    }
}

checkParity(number);
