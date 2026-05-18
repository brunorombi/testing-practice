export const capitalize = function(str) {
    return str[0].toUpperCase() + str.slice(1);
}

export const reverseString = function(str) {
    return str.split('').reverse().join('')
}

export const calculator = {
    add: (a, b) => a + b,
    subtract: (a, b) => a - b,
    divide: (a, b) => a / b,
    multiply: (a, b) => a * b
}

export const caesarCipher = function(str, shiftFactor) {
    let encripted = ""

    encripted = Array.prototype.map.call(str, (letter) => {
        const charCode = letter.charCodeAt();
        if(charCode < 65 || (charCode > 90 && charCode < 97) || charCode > 122)
            return letter;

        if(charCode <= 90) {
            const sum = charCode + shiftFactor;
            if (sum > 90) {
                const remainder = (sum - 65) % 26;
                return String.fromCharCode(remainder + 65);
            }
            return String.fromCharCode(sum);
        }

        const sum = charCode + shiftFactor;
        if(sum > 122) {
            const remainder = (sum - 97) % 26;
            return String.fromCharCode(remainder + 97);
        }
            return String.fromCharCode(sum);
    })

    return encripted.join('');
}

export const analyzeArray = function(arr) {
    const length = arr.length;
    const average = arr.reduce((sum, val) => sum + val, 0) /length;
    const sorted = arr.sort((a, b) => a - b);
    const min = sorted[0];
    const max = sorted[length - 1];

    return {
        average: average,
        min: min,
        max: max,
        length: length
    }
}
