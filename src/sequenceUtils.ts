export const generateFibonacci = (limit: number): number[] => {
  if (!Number.isFinite(limit)) return [];

  const numbers: number[] = [];
  let current = 0;
  let next = 1;

  while (current <= limit) {
    numbers.push(current);
    [current, next] = [next, current + next];
  }

  return numbers;
};

export const generatePrimeNumbers = (limit: number): number[] => {
  if (!Number.isFinite(limit)) return [];

  const primes: number[] = [];

  for (let num = 2; num <= limit; num++) {
    let isPrime = true;

    for (let divisor = 2; divisor * divisor <= num; divisor++) {
      if (num % divisor === 0) {
        isPrime = false;
        break;
      }
    }

    if (isPrime) {
      primes.push(num);
    }
  }

  return primes;
};
