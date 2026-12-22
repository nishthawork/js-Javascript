const accountId = 123  //can not change
let accountemail= "nishtha@gmail.com"  // can be changes
var accountpass = "1234"                // can be changes
accountCity = "Noida"                   // can be changes
let accountstate;                       //it will behave as undefined


//accountId = 1 //not allowed
accountemail="abc@gmail.com"
accountpass = "222"
accountCity = "meerut"
console.log(accountId);
console.table([accountId,accountemail,accountpass, accountCity,accountstate])


//not prefer to use var 
// because of issue in block scope and functional scope