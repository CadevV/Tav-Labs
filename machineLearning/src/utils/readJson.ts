import { readFile } from "node:fs/promises";

export async function readJson(caminhoJson: string) {
  try {
    const cont = await readFile(`./${caminhoJson}`, "utf-8");

    const dados = JSON.parse(cont);

    return dados;
  } catch (erro) {
    console.log(`Erro Ao tentar ler ou interpretar o Json: ${erro}`)
    throw erro;
  }
}
