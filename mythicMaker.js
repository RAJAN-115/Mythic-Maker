// Step 1: Create our first character using various primitive types.
// We are creating an 'object' named characterA. An object is a collection of key-value pairs.
// The values here are 'primitive types':
// 'name' is a String
// 'healthPoints' is a Number
// 'isLegendary' is a Boolean
// 'specialAbility' is null (explicitly no value)
const characterA = {
  name: 'Gideon',
  healthPoints: 100,
  isLegendary: true,
  specialAbility: null, // Gideon hasn't unlocked one yet.
};

// ---

// Let's also define a nickname, but not assign it yet.
// We declare a variable 'gideonNickname' without giving it a value.
// In JavaScript, variables that are declared but not initialized have the value 'undefined'.
let gideonNickname; // This is currently 'undefined'

// We print the object and the undefined variable to the console to see their current state.
console.log('Character A created:', characterA);
console.log("Gideon's Nickname:", gideonNickname);

// ---

// Step 2: Create a second character that looks identical.
// We are creating a brand new object in a different location in memory.
// Even though its contents are identical to characterA, it is a completely separate entity.
const characterB = {
  name: 'Gideon',
  healthPoints: 100,
  isLegendary: true,
  specialAbility: null,
};

// Compare the objects.
// When you use '===' to compare two objects, you are checking if they are the *exact same object* in memory (i.e., they have the same memory address).
// Since characterA and characterB are two separate objects, this will log 'false'.
console.log('Is Character A the same as Character B?', characterA === characterB);

// Compare their primitive properties.
// Here, we are comparing the primitive 'string' values of the 'name' property from each object.
// Since 'Gideon' is equal to 'Gideon', this will log 'true'.
console.log('Are their names the same?', characterA.name === characterB.name);

// ---

// Create a new variable 'processedClone' and assign characterA to it.
// This does NOT create a new object. Instead, it creates a 'reference' or a "pointer".
// Both 'processedClone' and 'characterA' now point to the very same object in memory.
let processedClone = characterA;

// Because both variables point to the same object, comparing them with '===' will result in 'true'.
console.log('is the clone the same as Character A ', processedClone === characterA);

// When we modify the object using the 'processedClone' reference...
processedClone.healthPoints = 50;
// ...the change is reflected in the original 'characterA' because they are the same object.
console.log("Character A's health after clone was damaged:", characterA.healthPoints);

// ---

// We can add new properties to an object at any time.
// Here we add a 'level' property using dot notation.
characterA.level = 1;
// We can also add properties whose values are other objects, creating a nested structure.
characterA.stats = {
  strength: 15,
  agility: 12,
};

// We use bracket notation `['property-name']` to add a property when the key has special characters (like a hyphen).
characterA['class-name'] = 'warrior';

console.log('Upgraded Character A :', characterA);

// ---

// Bracket notation is also useful for accessing properties using a variable.
// We store the string 'strength' in the variable 'stateBoost'.
let stateBoost = 'strength';

// This line is equivalent to `characterA.stats.strength += 5;`
// It uses the value of 'stateBoost' to determine which property to access.
characterA.stats[stateBoost] += 5;

console.log('Boosted Strength:', characterA.stats.strength);

// ---

// This function creates a 'shallow clone' of an object.
// A shallow clone is a new object whose top-level properties are copies of the original.
function cloneCharacter(char) {
  // 1. Create a new, empty object. This will be our clone.
  let myNewObject = {};
  // 2. Loop through every key (e.g., 'name', 'healthPoints') in the original object ('char').
  for (let key in char) {
    // 3. For each key, copy the value from the original object to the new object.
    myNewObject[key] = char[key];
  }
  // 4. Return the newly created object.
  return myNewObject;
}

// We call the function to create a safe, separate copy of characterA.
const safeClone = cloneCharacter(characterA);

// Now, when we modify the safeClone...
safeClone.name = 'Valerius';
safeClone.healthPoints = 25;

// ...the original characterA remains unchanged because 'safeClone' is a completely separate object.
console.log('original Character A:', characterA);
// We log the clone to see its new, modified state.
console.log('safe clone :', safeClone);

// ---

// We add another nested object to our character using bracket notation.
characterA['equipment'] = {
  weapon: 'Iron Sword',
  armor: 'Chainmail',
};

// We can access and modify properties on nested objects using "dot chaining".
// `characterA` -> gets the main object
// `.equipment` -> gets the nested equipment object
// `.weapon`    -> gets the weapon property, which we then update.
characterA.equipment.weapon = 'Steel Axe';

// Finally, we log the character to see all the final changes.
console.log('Final Upgraded Character A:', characterA);

// ---

// This is a reusable function to modify a specific statistic on any character object.
// It takes three arguments:
// 'char': The character object to modify.
// 'stat': A string representing the name of the property to change (e.g., 'healthPoints').
// 'amount': The number to subtract from the stat.
function dealDamage(char, stat, amount) {
  // Because objects are passed by reference, this function will modify the ORIGINAL object that is passed in.
  // We use bracket notation `char[stat]` to dynamically access the property whose name is stored in the 'stat' variable.
  char[stat] -= amount;
}

// Test the dealDamage function
// At this point in the code, characterA.healthPoints is 50.
console.log('Before damage:', characterA.healthPoints);

// We call the function, passing in our characterA object, the stat we want to change ('healthPoints'), and the amount (10).
dealDamage(characterA, 'healthPoints', 10);

// The function has modified the original characterA object directly.
// So, this will show the result of 50 - 10 = 40.
console.log('After damage:', characterA.healthPoints);
