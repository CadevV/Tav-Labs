import { readJson } from "./../utils/readJson.js";
import { writeJson } from "./../utils/writeJson.js";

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

export async function treinar(indexModel?: Model, epocas = 1) {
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
  console.time("treinamento");
  for (let epoca = 0; epoca < epocas; epoca++) {
    for (const treino of data) {
      const resultado = treino.a * pesoA + treino.b * pesoB;

      erro = treino.result - resultado;
      if (Math.abs(erro) > 0.00001) {
        pesoA = pesoA + erro * treino.a * taxa;
        pesoB = pesoB + erro * treino.b * taxa;
      }
    }
  }
  await writeJson("./src/models/models.json", {
    name: modelFind.name,
    version: modelFind.version,
    pesoA: pesoA,
    pesoB: pesoB,
  });
  console.timeEnd("treinamento");
  console.log("Terminou");
}
