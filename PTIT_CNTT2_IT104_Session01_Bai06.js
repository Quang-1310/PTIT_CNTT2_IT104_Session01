let userName = prompt("Nhập tên người dùng");
let userAge = prompt("Nhập tuổi người dùng");
let userRole = prompt("Nhập vai trò người dùng");

userAge = userAge || 18;
userRole = userRole || "user";

let user = {
    name : userName,
    age : userAge,
    role : userRole
}


let createUser = (nameUser, userAge, userRole) => {
    console.log(`user : ${nameUser}, age : ${userAge}, role : ${userRole}`);
};

createUser(user.name, user.age, user.role);
// createUser(user.name);