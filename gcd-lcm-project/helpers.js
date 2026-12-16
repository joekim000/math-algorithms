export function isValidInteger(value, min = 1, max = 1e3) {
  // TODO: Validate your input range and integer check
  const rawInput = value.trim();
  const num = Number(rawInput);

  if (rawInput === "" || !Number.isInteger(num) || num < min || num > max) {
    return false;
  }
  return true;
}

export function gcd(a, b) {
  // TODO: Implement the Euclidean algorithm
  let remainder, a1, b1;
  if (a < b) {
    b1 = a;
    a1 = b;
  } else {
    a1 = a;
    b1 = b;
  }
  do {
    remainder = a1 % b1;
    a1 = b1;
    b1 = remainder;
  } while (remainder !== 0);
  return a1;
}

export function isCoPrime(a, b) {
  // TODO: Return true if a and b are coprime, false otherwise
  if (gcd(a,b) === 1) {
    return true;
  } else {
    return false;
  }
}

export function lcm(a, b) {
  // TODO: Return the Least Common Multiple using gcd
  return (a * b) / (gcd(a, b));
}
