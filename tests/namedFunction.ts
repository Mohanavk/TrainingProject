
/*//:Named function with no parameter and no retun type

function display():void
{
    console.log("Welcome to typescript"); //decalring a function
}
display(); //calling a function - tsx tests\namedFunciton.ts

//Named function with parameters and return value

/*function addNumbers(x:number, y:number):number
{
    return x+y;
}

console.log(addNumbers(2,3));

//let res:number=addNumbers(2,3);
//console.log(res);

// Named function with Rest parameters - we can pass n number of parameters of same data type

function addNumbers(...nums:number[])

{
let i;
let sum:number=0;

for(i=0;i<nums.length;i++)
    {
    sum=sum+nums[i];
    }
console.log("sum of all numbers",sum)
}

addNumbers(1,4,6,8,9);
addNumbers(3,5,9);

// Named function with Rest parameters - we can pass n number of parameters of different data types
function findElements(...elements:(number | string)[]):number
{
    return elements.length;

}

console.log(findElements(3,"john",5,"scott",9,"mohana"));*/

//Named function with optional parameters0

/*function displayDetails(id:number, name:string, mailId?:string):void
{
  console.log("ID:",id);
  console.log("Name:",name);
  if(mailId !==undefined)
  {
    console.log("Email:",mailId);
  }
}
  displayDetails(123,"scott","scot@gmail.com");
  displayDetails(123,"scott");*/

  //Named function with default parameters

  function calculateDiscount(price:number,rate:number=0.50):void{
    let discount:number=price*rate;
    console.log ("Discount Amount:" , discount);
  }
  calculateDiscount(1000); //default value is taken
  calculateDiscount(1000,0.30); //explicit value is taken


