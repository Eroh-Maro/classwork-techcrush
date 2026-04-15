const str = "Nigeria is awesome";

// get the first word
const country = str.substring(0, 7);
console.log(country);

// get last word
const awesome = str.slice(-7);
console.log(awesome);

// get the middle word
const isWord = str.slice(8, 10);
console.log(isWord);


const names = "John,Jane,Doe";

// turn it into array
const namesArray = names.split(",");
console.log(namesArray);

// join with space instead of comma
const joinedNames = namesArray.join(" ");
console.log(joinedNames);


const path = "/user/home/docs";

// split the path
const pathArray = path.split("/");
console.log(pathArray);

// pick out "home"
const home = pathArray[2];
console.log(home);


const email = "user@example.com";

// get username part
const username = email.split("@")[0];
console.log(username);

// check if it's a .com
const isCom = email.endsWith(".com");
console.log(isCom);

// replace @ with AT
const replacedEmaujil = email.replace("@", "AT");
console.log(replacedEmail);