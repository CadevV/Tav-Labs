import { input } from "../utils/input.js";
import { prever } from "./../../../machineLearning/src/inference/prever.js";

export async function chat() {
  let continuar = false;
  do {
    const resposta = await input.question(
      "Entre Com uma conta de soma!! exemplo (1 + 1): ",
    );

    const separarNumeros = resposta.split(" ");

    const numeros = separarNumeros
      .map((el) => Number(el))
      .filter((el) => Number.isFinite(el));

    if (numeros.length !== 2) continue;

    await prever(
      { name: "saltav", version: 0.4 },
      { a: numeros[0] ?? 0, b: numeros[1] ?? 0 },
    );

    const perguntaContinuar = await input.question("Deseja Continuar? (s/n):")

    continuar = perguntaContinuar.toLowerCase() === "s" ? true : false 

  } while (continuar === true);
}
