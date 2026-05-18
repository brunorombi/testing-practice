import {
  capitalize,
  reverseString,
  calculator,
  caesarCipher,
  analyzeArray,
} from "./utils";

test("capitalize a string", () => {
  expect(capitalize("bruno")).toBe("Bruno");
});

test("reverse a string", () => {
  expect(reverseString("bruno")).toBe("onurb");
});

test("calculate a number", () => {
  expect(calculator.add(20, 10)).toBe(30);
  expect(calculator.multiply(10, 10)).toBe(100);
  expect(calculator.subtract(30, 10)).toBe(20);
  expect(calculator.divide(100, 10)).toBe(10);
});

test("Caesar Cipher", () => {
  expect(caesarCipher("abc", 3)).toBe("def");
  expect(caesarCipher("xyz", 3)).toBe("abc");
  expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});

const object = analyzeArray([1, 8, 3, 4, 2, 6]);

test("Analize Array", () => {
  expect(object).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  });
});
