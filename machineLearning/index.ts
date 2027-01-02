import { prever } from "./src/inference/prever.js";
import { treinar } from "./src/treinamento/soma.js";

await treinar({ name: "saltav", version: 0.2 }, 10000000)

await prever({ name: "saltav", version: 0.2 }, { a: 0.1, b: 0.2 });
