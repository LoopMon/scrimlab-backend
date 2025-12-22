import mongoose from "mongoose"
import dotenv from "dotenv"

dotenv.config()

export async function connectDataBase() {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log("MongoDB conectado com sucesso")
  } catch (err) {
    console.error("Erro na conexão com o MongoDB:", err)
    // process.exit(1)
  }
}
