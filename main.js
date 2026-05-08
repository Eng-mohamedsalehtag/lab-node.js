import * as ops from "./index.js";
import { colorize } from "./color.js";
const main = () => {
  const [, , op, a, b] = process.argv;
  const numA = parseFloat(a);
  const numB = parseFloat(b);
  const result = ops[op](numA, numB);
  console.log(colorize(op, result));
};
main();
