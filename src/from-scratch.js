// find
const getUserById = (users, id) => {
  return users.find((user) => user.id === id)
};

// console.log(getUserById([
//   { id: 1, name: "Alice" },
//   { id: 2, name: "Bob" }
// ], 3));

// findIndex
const getIndexOfApple = (foods) => {
  return foods.findIndex((food) => food.name === "apple");
 };
 
//  console.log(getIndexOfApple([
//   { name: "banana" },
//   { name: "apple" },
//   { name: "orange" }
// ]));

// reduce
const getSquaredTotal = (nums) => {
  return nums.reduce((acc, num) => acc + num ** 2, 0);
};

//console.log(getSquaredTotal([2, 3, 4]));

// every
const hasOnlyEvenNumbers = (nums) => {
  if (nums.length === 0) {
    return false;
  } else {
    return nums.every((num) => num % 2 === 0)
  }
};

 //console.log(hasOnlyEvenNumbers([]));

// some
const anyGreaterThan10 = (nums) => { 
  return nums.some((num) => num > 10);
};

//console.log(anyGreaterThan10([2, 3, 11]));

// Use your judgement to decide which array method to use!
const roundAll = (nums) => {
  return nums.map((num) => Math.round(num));
 };

 //console.log(roundAll([1.2, 3.5, 4.8]));

const onlyStrings = (words) => {
  return words.filter((word) => typeof word === "string");
 };

//  console.log(onlyStrings([1, "hello", true, "world"]));

const stringsToLength = (words) => { 
  return words.map((word) => word.length);
};

// console.log(stringsToLength(["apple", "hi", "banana"]));

const totalGreaterThanGiven = (nums, given) => {
  let sum = nums.reduce((acc, num) => acc + num, 0);
  if (sum > given) {
    return true;
  } else {
    return false;
  }
 };

// console.log(totalGreaterThanGiven([1, 2, 3], 5));
// // → true  (sum is 6)

// console.log(totalGreaterThanGiven([1, 1, 1], 5));
// // → false (sum is 3)

const numberOfLongWords = (words) => {
  let longWords = words.filter((word) => word.length > 4).length;
  if (longWords === 0) {
    return 0;
  } else {
    return longWords;
  }
};

// console.log(numberOfLongWords(["hi", "hello", "world", "js"]));
// // → 2  ("hello" and "world")

// console.log(numberOfLongWords(["cat", "dog"]));
// → 0

const numberOfCharacters = (string) => {
  let stringObj = {};
  [...string].forEach((letter) => {stringObj[letter] = (stringObj[letter] || 0) + 1});
  return stringObj
};

//console.log(numberOfCharacters("hello world"));

const removeJerkFromCompany = (company) => {
  let jerk = company.findIndex(employee => employee.personality === "jerk");
  if (jerk !== -1) {
    company.splice(jerk, 1);
  }
  return;
};

removeJerkFromCompany([
  { name: "Alice", personality: "nice" },
  { name: "Bob", personality: "jerk" }
]);

// → [ { name: "Alice", personality: "nice" } ]

const chosenCoordinates = (coordinates, num) => {
  return coordinates.find((coordinate) => coordinate[0] + coordinate[1] === num);
 };

// console.log(chosenCoordinates([[1, 2], [3, 7], [4, 5]], 10));
// // → [3, 7]

// console.log(chosenCoordinates([[1, 2], [2, 2]], 10));
// → undefined

// Sorting Functions
const sortWords = (words) => {
  return [...words].sort();
};

// const unsortedNames = ['Charlie', 'Debbie', 'Alice', 'Bob'];
// const sortedNames = sortWords(unsortedNames);

// console.log(sortedNames); // ['Alice', 'Bob', 'Charlie', 'Debbie']
// console.log(unsortedNames); // ['Charlie', 'Debbie', 'Alice', 'Bob']

const sortNumbers = (nums) => {
  return [...nums].sort((a, b) => a - b);
 };

// const unsortedNums = [1, 100, 14, 3, 2, 11];
// const sortedNums = sortNumbers(unsortedNums);

// console.log(sortedNums); // [1, 2, 3, 11, 14, 100]
// console.log(unsortedNums); // [1, 100, 14, 3, 2, 11]

const sortNumbersBetter = (nums, isDescending) => {
  if (isDescending === true) {
    return [...nums].sort((a, b) => b - a);
  } else {
    return sortNumbers(nums);
  }
 };

// const unsortedNums = [1, 100, 14, 3, 2, 11];
// const bigToSmall = sortNumbersBetter(unsortedNums, true);
// console.log(bigToSmall); // [100, 14, 11, 3, 2, 1]

// const smallToBig = sortNumbersBetter(unsortedNums); // default param
// console.log(smallToBig); // [1, 2, 3, 11, 14, 100]

const sortUsersByOrder = (users) => {
  return [...users].sort((a, b) => a.order - b.order);
};

// const users = [
//   { name: 'Alice', order: 1 },
//   { name: 'Bob', order: 3 },
//   { name: 'Charlie', order: 2 },
//   { name: 'Debbie', order: 4 },
// ];

// const sortedUsers = sortUsersByOrder(users);
// console.log(sortedUsers);
// // [
// //   { name: 'Alice', order: 1 },
// //   { name: 'Charlie', order: 2 },
// //   { name: 'Bob', order: 3 },
// //   { name: 'Debbie', order: 4 },
// // ]

const sortUsersByName = (users) => {
  return [...users].sort((a, b) => {
  const nameA = a.name.toUpperCase(); // ignore upper and lowercase
  const nameB = b.name.toUpperCase(); // ignore upper and lowercase
  if (nameA < nameB) {
    return -1;
  }
  if (nameA > nameB) {
    return 1;
  }

  return 0;
  });
};

// const users = [
//   { name: 'Alice', order: 1 },
//   { name: 'Bob', order: 3 },
//   { name: 'Charlie', order: 2 },
//   { name: 'Debbie', order: 4 },
// ];

// const sortedUsers = sortUsersByOrder(users);
// console.log(sortedUsers);
// // [
// //   { name: 'Alice', order: 1 },
// //   { name: 'Charlie', order: 2 },
// //   { name: 'Bob', order: 3 },
// //   { name: 'Debbie', order: 4 },
// // ]


module.exports = {
  getUserById,
  getSquaredTotal,
  hasOnlyEvenNumbers,
  getIndexOfApple,
  numberOfCharacters,
  anyGreaterThan10,
  roundAll,
  removeJerkFromCompany,
  onlyStrings,
  chosenCoordinates,
  stringsToLength,
  totalGreaterThanGiven,
  numberOfLongWords,
  sortWords,
  sortNumbers,
  sortNumbersBetter,
  sortUsersByOrder,
  sortUsersByName,
};
