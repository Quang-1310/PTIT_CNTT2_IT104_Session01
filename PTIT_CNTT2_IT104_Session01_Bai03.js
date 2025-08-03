const students =  [
    { id: 1, name: "Nguyễn A" }, 
    { id: 2, name: "Trần B" }
]

students.forEach(user => {
    console.log(`Xin chào ${user.name}! Mã số:${user.id}.`);

})