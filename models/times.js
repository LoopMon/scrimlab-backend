import mongoose from "mongoose"

const Schema = mongoose.Schema

function arrayLimit(val) {
  return val.length <= 5
}

const schema = new Schema({
  nome: { type: String, required: true },
  imagem: { type: String, required: true },
  pais: { type: String },
  jogadores: [
    {
      type: Schema.Types.ObjectId,
      ref: "Jogador",
      validate: [arrayLimit, "{PATH} excede o número máximo de 5 jogadores"],
    },
  ],
})

export default mongoose.model("Time", schema)
