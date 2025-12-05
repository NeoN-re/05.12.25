const containsChar = (str, str2) => {
    for (let i = 0; i < str.length; i++) {
        if (str[i] === str2) {
            return true;
        }
    }
    return false;
};

const reverse = (str) => {
    let result = '';
    for (let i = str.length - 1; i >= 0; i--) {
        result += str[i];
    }
    return result;
};

const wordsToRegister = (str) => {
    let result = '';
    for (let i = 0; i < str.length; i++) {
        result += i % 2 === 0 ? str[i].toLowerCase() : str[i].toUpperCase();
    }
    return result;
};

const sumOfDigitsInString = (str) => {
    let sum = 0;
    for (let i = 0; i < str.length; i++) {
        const char = str[i];
        if (char >= '0' && char <= '9') {
            sum += parseInt(char, 10);
        }
    }
    return sum;
};

const checkChars = (str, str2, str3) => {
    if (!str.includes(str2)) {
        return 'Error';
    }let result = '';
    for (let i = 0; i < str.length; i++) {
        result += str[i] === str2 ? str3 : str[i];
    }
    return result;
};