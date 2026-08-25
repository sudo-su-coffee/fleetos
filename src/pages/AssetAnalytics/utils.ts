// check if a number is float
export const isFloat = (n: number) => {
  return Number(n) === n && n % 1 !== 0;
};

// formatting number with suffix
export const formatNumber = (num: number) => {
    const crore = 10000000;
    const lakh = 100000;
    const thousand = 10000;

    if (num >= crore) {
      return { count: Number((num / crore).toFixed(2)), suffix: "Cr" };
    } else if (num >= lakh) {
      return { count: Number((num / lakh).toFixed(2)), suffix: "L" };
    } else if (num >= 10000) {
      return { count: Number((num / thousand).toFixed(2)), suffix: "K" };
    } else {
      return { count: isFloat(num) ? num?.toFixed(2) : num, suffix: "" };
    }
};

export const removePvtLtd=(customerName: string) => {    
  // Regular expression to match "PRIVATE LIMITED" or "Pvt Ltd" in a case-insensitive manner
  const regex = /PRIVATE LIMITED|Pvt Ltd/gi;
  // Replace occurrences of "PRIVATE LIMITED" or "Pvt Ltd" with an empty string
  const newName = customerName.replace(regex, '');
  return newName;
};

