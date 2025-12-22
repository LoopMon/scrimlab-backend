import mongoose from "mongoose"

const Schema = mongoose.Schema

const schema = new Schema({
  nome: { type: String, required: true },
  imagem: { type: String, required: true },
})

export default mongoose.model("Jogador", schema)
