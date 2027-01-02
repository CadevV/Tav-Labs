import { chat } from "./src/interface/chat.js";
import { input } from "./src/utils/input.js";

console.time("Programa")

console.log("Tav Labs")

await chat()

console.timeEnd("Programa")
input.close()