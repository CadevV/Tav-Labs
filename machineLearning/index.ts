import { readJson } from "./src/utils/readJson.js";
import { writeJson } from "./src/utils/writeJson.js";

interface Model {
  name: string;
  version: number;
}

interface List {
  name: string;
  version: number;
  pesoA: number;
  pesoB: number;
}

async function treinar(indexModel?: Model, epocas = 1) {
  const listaModelos: List[] = await readJson("./src/models/models.json");

  const modelFind: List = listaModelos.find(
    (el) => el.name === indexModel?.name && el.version === indexModel?.version,
  ) ?? { name: "error", version: 0, pesoA: NaN, pesoB: NaN };

  if (!Number.isFinite(modelFind.pesoA) || !Number.isFinite(modelFind.pesoB))
    return;

  let pesoA = modelFind?.pesoA ?? 0.2;
  let pesoB = modelFind?.pesoB ?? 0.5;
  let taxa = 0.01;
  let erro: number;
  const data = await readJson("./src/datasets/dataset.json");

  for (let epoca = 0; epoca < epocas; epoca++) {
    console.clear();
    console.log();
    console.log(`Epoca: ${epoca + 1}`);

    for (const treino of data) {
      const resultado = treino.a * pesoA + treino.b * pesoB;

      erro = treino.result - resultado;
      if (Math.abs(erro) > 0.001) {
        pesoA = pesoA + erro * treino.a * taxa;
        pesoB = pesoB + erro * treino.b * taxa;
      }

      console.log();
      console.log(
        `Conta Esperada: ${treino.a} + ${treino.b} = ${treino.result}`,
      );
      console.log(
        `Conta: ${treino.a} + ${treino.b} = ${resultado} (Aproximado: ${Math.round(resultado)})`,
      );
      console.log(
        `Estatisticas: Peso A: ${pesoA}, Peso B: ${pesoB}, Erro: ${erro}`,
      );
    }
    writeJson("./src/models/models.json", {
      name: modelFind.name,
      version: modelFind.version,
      pesoA: pesoA,
      pesoB: pesoB,
    });
  }
}

treinar({ name: "saltav", version: 0.1 }, 1000);
