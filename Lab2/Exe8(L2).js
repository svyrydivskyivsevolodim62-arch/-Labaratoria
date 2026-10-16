
function createUser (a,b) {
    let userInfo = {name: a, city: b};
    console.log(userInfo);
    return {name:a,city:b};
}



const user = createUser("Marcus","Kharkiv");
const user2 = createUser("Eva","Kharkiv");
console.log(user2.name)
