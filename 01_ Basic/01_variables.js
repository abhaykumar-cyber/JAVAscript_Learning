const accountId = 144553
let accountEmail = "abhay@google.com"
var accountPassword = "12345"
accountCity ="jaipur"
let accountState;

// accountId = 2 // not allowed
accountEmail = "ghh@.com"
accountPassword = "345666"
accountCity = " Panipat"

console.log(accountId);
console.log(accountEmail);

/*
prefer not to use var
because of issue in block scope and functional scope
*/


console.table([accountId, accountEmail,accountPassword,accountCity,accountState]);


