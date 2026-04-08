# JS Assignment

## Approach & Complexity

### Q1 - Digit Gatekeeper

Loop through all numbers from L to R. For each number, check divisibility by K, ensure it has no digit 0, compute sum of digits, and verify if the sum is prime. Count valid numbers.

Time: O((R − L) * d)
Space: O(1)

 

### Q2 - Roll-Seed Lock

Start with N and apply the transformation 3 times based on whether the number is even or odd. After that, check if the result is a 3-digit number and if its middle digit equals the seed.

Time: O(1)
Space: O(1)

 

### Q3 - Mirror Corridor

Try values of X from 0 to 100000. For each X, check if N + X is both a palindrome and divisible by K. Return the first valid X.

Time: O(100000 * d)
Space: O(1)



### Q4 - Fare Calculator

Compute fare step by step using given rules: base calculation, late fee, distance adjustment, seed adjustment, and final rounding.

Time: O(1)
Space: O(1)

 

### Q5 - Skipping Numbers

Keep increasing m and add numbers that are not divisible by (seed + 2) until the sum becomes at least N. Output m and the sum.

Time: O(m)
Space: O(1)

 

### Q6 - Contest Score Judge

Calculate score using the formula. Apply constraints like non-negative score and penalty. Finally, determine PASS or FAIL.

Time: O(1)
Space: O(1)

 

d = number of digits in a number
