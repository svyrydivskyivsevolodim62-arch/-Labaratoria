

const usersInfo = [
    { name: 'Twilight Sparkle', phone: '+380445554433' },
    { name: 'Pinkie Pie', phone: '+380098848832' },
    { name: 'Fluttershy', phone: '+380445796666' }
]


function findPhoneByName (name){
for (const user of usersInfo) {
    if (user.name === name){
        console.log(user.phone);
        return user;
    }
    
}
}

findPhoneByName('Pinkie Pie')
