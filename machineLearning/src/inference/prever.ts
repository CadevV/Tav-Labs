import { readJson } from "../utils/readJson.js";

interface Model {
  name: string;
  version: number;
}

interface Entrada {
  a: number;
  b: number;
}

interface List {
  name: string;
  version: number;
  pesoA: number;
  pesoB: number;
}

export async function prever(model: Model, entrada : Entrada) {
    const listaModelo : List[] = await readJson("./src/models/models.json")

    const modelSelect = listaModelo.find((el) => el.name === model.name && el.version === model.version)

    if(!modelSelect){
        return false
    }

    const {a, b} = entrada

    const calcular = a * modelSelect.pesoA + b * modelSelect.pesoB

    console.log(Number(calcular.toFixed(10)))

    return Number(calcular.toFixed(10))
}
