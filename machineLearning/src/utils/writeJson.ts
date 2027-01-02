import { writeFile } from "node:fs/promises";
import { readJson } from "./readJson.js";

interface List {
  name: string;
  version: number;
  pesoA: number;
  pesoB: number;
}

export async function writeJson(caminho: string, dados: List) {
  try {
    const atual : List[] = await readJson(caminho)

    const atualizar = atual.find((el) => el.name === dados.name && el.version === dados.version)

    if(atualizar) {
        Object.assign(atualizar, dados)
    } else {
        atual.push(dados)
    }

    const formatar = JSON.stringify(atual, null, 2);
    await writeFile(caminho, formatar, "utf-8");
  } catch (error) {
    console.error("Erro ao salvar JSON:", error);
    throw error;
  }
}
