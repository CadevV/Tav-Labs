import { input } from "./src/utils/input.js";

console.time("Programa")

console.log("Tav Labs")

await input.question("Digite Algo: ")

console.timeEnd("Programa")
input.close()