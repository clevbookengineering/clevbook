function log(x) {
  console.log(x);
}
function prac() {
  console.log("WELCOME TO PRACTICE SPCACE");
}

let arr = [1, 2, 3, 4, 5, 5, 6, 7];

const getIndex = arr.findIndex((item, index) => {
  return item === 100;
});
console.log(getIndex);
let str = arr.join();

prac();
log(arr);
log(str);

async function px() {
  console.log(1);
}
async function py() {
  console.log(2);
}
let myObject = {
  printx: px,
  printy: py,
};

myObject.printx();
myObject.printy();

function print() {
  return this;
}
let logg = (x) => console.log(x);

logg("OOP LOGS");
let obj = {};

function addToObject(name, childObject) {
  obj[name] = childObject;
  logg(JSON.stringify(obj));
}

addToObject("login", { username: "ceoclevbook", password: "Sierra7z1&" });
addToObject(
  "jwt",
  "bhbfbjbebfehhbfkw2u73hr8g38bbfei38og43tfvr632v7379182y7v3r4ee73",
);
function loopThroughObj() {
  for (let keys in obj) {
    logg(keys);
    logg(JSON.stringify(keys + " " + obj[keys]));
  }
}

loopThroughObj();
