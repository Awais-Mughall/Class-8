let names = ["Awais", "Ali", "Rohaan"];
console.log(names);

names.push("Mughal");
console.log(names);

names.pop();
names.pop();
console.log(names);

console.log(names.length);
console.log(names.indexOf("Ali"));

//Map function

names.map((ab) => {
  console.log("hi" + ab);
});

const newArray = names.filter((ab) => {
  if (ab.includes("Ali") == false) {
    return ab;
  }
});
console.log(newArray);

if (names.includes("Awais")) {
  console.log("Awais is here");
}

const carInfo = {
  make: "toyota",
  model: "2020",
  owner: "Awais",
};
console.log(carInfo.model);

carInfo.doesInspectionHappen = true;
carInfo.model = "2025";
console.log(carInfo);
