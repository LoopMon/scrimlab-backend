import express from "express"
import fs from "fs"
import cors from "cors"
import { connectDataBase } from "./database/connection.js"
import dotenv from "dotenv"

dotenv.config()

import auth from "./middleware/auth.js"
import appRoutes from "./routes/app.js"
import usuarioRoutes from "./routes/usuario.js"
import partidaRoutes from "./routes/partida.js"
import jogadorRoutes from "./routes/jogador.js"
import timeEmPartidaRoutes from "./routes/timeEmPartida.js"
import timeRoutes from "./routes/time.js"

const app = express()
const PORT = process.env.PORT || 3000
const HOST = process.env.SERVER_IP || "localhost"

const loadData = (filePath) => {
  return JSON.parse(fs.readFileSync(filePath, "utf8"))
}

await connectDataBase()

app.use(cors())

app.use(express.json())
app.use("/usuario", usuarioRoutes)
app.use("/partida", auth, partidaRoutes)
app.use("/jogador", auth, jogadorRoutes)
app.use("/time", auth, timeRoutes)
app.use("/timeEmPartida", auth, timeEmPartidaRoutes)
app.use("/", appRoutes)

// catch 404 and forward to error handler
app.use((req, res) => {
  res.status(404).json({
    message: "Desculpe, você está numa rota fora dos meus limites :(",
  })
})

app.listen(PORT, HOST, () => {
  console.log(`Servidor rodando em http://${HOST}:${PORT}`)
})
