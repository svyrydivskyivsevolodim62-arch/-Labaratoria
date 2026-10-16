const obj = [true, 'hello', 5, 12, -200, false, false, 'word', 42, true, 'javascript', -7, 0, 'KPI', false
    , 100, 'Saske', 2, true, 'Naruto'];

const collection = {};
function inc (n, hash) {
    for (const item of n) {
        const type = typeof item;
        if (hash[type]) {
            hash[type] += 1;  
        } else {
                hash[type] = 1;
            }
 
    }
};

inc (obj, collection);
console.dir(collection);