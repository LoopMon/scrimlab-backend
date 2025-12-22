import mongoose from "mongoose"

const Schema = mongoose.Schema

const EstatisticaJogadorSchema = new Schema({
  idJogador: { type: Schema.Types.ObjectId, ref: "Jogador", required: true },
  abates: { type: Number, default: 0 },
  mortes: { type: Number, default: 0 },
  assistencias: { type: Number, default: 0 },
})

const schema = new Schema({
  idTime: { type: Schema.Types.ObjectId, ref: "Time", required: true },
  estatisticas: [EstatisticaJogadorSchema],
})

export default mongoose.model("TimeEmPartida", schema)
