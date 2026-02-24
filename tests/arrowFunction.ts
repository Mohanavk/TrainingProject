//aroow function with no parameters and no retun type

/*let greet=():void =>
{
    console.log("Hello Typescript");
};
greet();*/

//2.Arrow function with parameters and return type //if only single statement inside the body then curly braces are optional

/*let add=(a:number,b:number):number =>
{
    return a+b;

}

   console.log(add(3,5));*/

   //Arrow function with Implicit return - this works only if there is single return statement in block of code.

   /*let add=(a:number,b:number):number =>a+b;
   let multi=(a:number,b:number):number =>a*b;

   console.log(add(10,20));
   console.log(multi(10,20));*/

   //Arrow function with optional parameters

  /* let displayDetails=(id:number, name:string, mailId?:string):void =>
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

  //Arrow function with default parameters:

 /*let calculateDiscount =(price:number,rate:number=0.50):void =>
 {
    let discount:number=price*rate;
    console.log ("Discount Amount:" , discount);
  }
  calculateDiscount(1000); //default value is taken
  calculateDiscount(1000,0.30); //explicit value is taken*/

// Named function with Rest parameters - we can pass n number of parameters of different data types


let findElements=(...elements:(number | string)[]):number =>
{
    return elements.length;

}

console.log(findElements(3,"john",5,"scott",9,"mohana"));
console.log(findElements(3,5,8,10,40,70,1,6,9));
console.log(findElements(3,"john",5,"scott",9));




