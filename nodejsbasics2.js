// const accessDetailsOfImtiaz = require('./nodejsbasics1');
const all = require('./nodejsbasics1');

// first way of accessing with single exports

// console.log(`Name: ${accessDetailsOfImtiaz.nameOfImtiaz()}`);
// console.log(`Age: ${accessDetailsOfImtiaz.ageOfImtiaz()}`);
// console.log(`CGPA: ${accessDetailsOfImtiaz.cgpaOfImtiaz()}`);

// second way of accessing with a module

// console.log(`Name: ${accessDetailsOfImtiaz.name()}`);
// console.log(`Age: ${accessDetailsOfImtiaz.age()}`);
// console.log(`CGPA: ${accessDetailsOfImtiaz.cgpa()}`);

// third way of accessing
console.log(`Name: ${all.name()}`);
console.log(`Age: ${all.age()}`);
console.log(`CG: ${all.cgpa()}`);
