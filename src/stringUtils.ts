export const capitalize = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

export const reverseString = (str: string): string => {
  return [...str].reverse().join('');
};
