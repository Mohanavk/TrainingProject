//Arrays in typescript: arrays are a oredered collection of elements
//using literal:

//let names:string[]=["John","Peter","Smith","Scott"]; //declaration and intialization of an array
//console.log(names);

//using Generic way using Array keyword:Mostly used in Typescript

//let empNames:Array<string>=["John","Peter","Smith","Scott"];
//console.log(empNames.length);
let empIds:Array<number>=[ 101,102,103,104];
//console.log(empIds);
//let data:Array<string | number>=["john",107,109,"Smith"];
//console.log(data);
//let mixedData:Array<any>=["Mohana",43.2,null,90];
//console.log(mixedData); */

//Iterating an array using traditional for loop
/* et empNames:Array<string>=["John","Peter","Smith","Scott"];
console.log("Size of an array:" , empNames.length);

for(let i=0;i<empNames.length;i++) // or for(let i=0;i<=empNames.length-1;i++)

{
  console.log(empNames[i]); //i is representing an index

}
 */
// for .... in loop(using indexing concept)
/* console.log("Employee Ids....");

for(let i in empIds)
{
  console.log(empIds[i]);
} */

// for of
console.log("Employee Ids....");

for(let value of empIds)
{
  console.log(value);
}

//passing an array to the function .search an element in an array using function

