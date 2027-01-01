import express, { type Request, type Response } from "express";
import { loadEnvFile } from "node:process";
import cors from "cors";

loadEnvFile()

const app = express()
const port = process.env.PORT

app.use(express.json())
app.use(cors())

app.listen(port, () => console.log(`Servidor Rodando na porta ${port}`))