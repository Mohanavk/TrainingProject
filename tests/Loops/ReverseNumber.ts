/* import { test } from '@playwright/test';

test('Reverse a number - Math approach', async () => {
  const num = 12345;
  let reversed = 0;

  while (num > 0) {
   // const digit = n % 10;
    reversed = reversed * 10 + num%10;
    num = num/10;
  }

  console.log("Original:" + num);
  console.log("Reversed numer is:"+reversed);
}); */

import { test } from '@playwright/test';

test('Reverse a number - Math approach', async () => {
  const num = 12345;
  let n = num;
  let reversed = 0;

  while (n > 0) {
    const digit = n % 10;
    reversed = reversed * 10 + digit;
    n = Math.floor(n / 10);
  }

  console.log(`Original: ${num}`);
  console.log(`Reversed: ${reversed}`);
});