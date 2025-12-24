import mongoose from "mongoose"

const Schema = mongoose.Schema

const schema = new Schema({
  idUsuarioCriador: {
    type: Schema.Types.ObjectId,
    ref: "Usuario",
    required: true,
  },
  mapa: { type: String, required: true },
  data: { type: Date, default: Date.now },
  score: { type: String },
  times: [
    {
      type: Schema.Types.ObjectId,
      ref: "TimeEmPartida",
    },
  ],
})

schema
  .path("times")
  .validate(
    (val) => val.length === 2,
    "A partida deve conter exatamente 2 times"
  )

export default mongoose.model("Partida", schema)
