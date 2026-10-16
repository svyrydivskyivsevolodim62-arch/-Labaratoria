'use strict';

const hash = {
   "spark": { name: 'Twilight Sparkle', phone: '+380445554433' },
   "pinkie": { name: 'Pinkie Pie', phone: '+380098848832' }
  
};

function findPhoneByName (name){
for (const user of Object.values(hash)) {
    if (user.name === name){
        console.log(user.phone);
        return user;
    }
    
}
}


hash["DeadlyParkourKiller Dark Brawl Stars Assassin Stalker Sniper 1998ukr"] = 
{ name: 'Fluttershy',
phone: '+380445796666' };


findPhoneByName('Fluttershy');
