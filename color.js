import chalk from "chalk";

export const colorize = (op, result) => {
  switch (op) {
    case "add":
      return chalk.green(result);
    case "sub":
      return chalk.red(result);
    case "mul":
      return chalk.blue(result);
    case "div":
      return chalk.yellow(result);
    default:
      return chalk.white(result);
  }
};
