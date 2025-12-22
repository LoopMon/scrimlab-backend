import mongoose from "mongoose"

const Schema = mongoose.Schema

function arrayLimit(val) {
  return val.length <= 5
}

function uniqueArray(val) {
  return val.length === new Set(val.map(String)).size
}

const schema = new Schema({
  nome: { type: String, required: true },
  imagem: { type: String, required: true },
  pais: { type: String },
  jogadores: [
    {
      type: Schema.Types.ObjectId,
      ref: "Jogador",
    },
  ],
})

schema
  .path("jogadores")
  .validate(arrayLimit, "{PATH} excede o número máximo de 5 jogadores")

schema
  .path("jogadores")
  .validate(uniqueArray, "Não é permitido jogadores duplicados no mesmo time")

export default mongoose.model("Time", schema)
