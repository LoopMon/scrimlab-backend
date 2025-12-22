import express from "express"
import Partida from "../models/partidas.js"

const router = express.Router()

// Rota para obter todas as partidas
router.get("/", async (req, res, next) => {
  try {
    const partidas = await Partida.find({})
    res.status(200).json({
      mensagemSucesso: "Partidas recuperadas com sucesso",
      partidas,
    })
  } catch (err) {
    return res.status(500).json({
      mensagemErro: "Erro ao buscar as partidas",
      erro: err,
    })
  }
})

// Rota para obter uma partida por ID
router.get("/:id", async (req, res, next) => {
  try {
    const partidaId = req.params.id
    const partida = await Partida.findById(partidaId)

    if (!partida) {
      return res.status(404).json({ mensagemErro: "Partida não encontrada" })
    }

    res.status(200).json({
      mensagemSucesso: "Partida recuperada com sucesso",
      partida,
    })
  } catch (err) {
    return res.status(500).json({
      mensagemErro: "Erro ao buscar a partida",
      erro: err,
    })
  }
})

// Rota para obter uma partida pelo nome do mapa
router.get("/mapa/:nome", async (req, res, next) => {
  try {
    const nomeMapa = req.params.nome
    const partida = await Partida.find({ nomeMapa })

    if (!partida) {
      return res.status(404).json({
        mensagemErro: "Partida com o mapa especificado não encontrada",
      })
    }

    res.status(200).json({
      mensagemSucesso: "Partida recuperada com sucesso",
      partida,
    })
  } catch (err) {
    return res.status(500).json({
      mensagemErro: "Erro ao buscar a partida",
      erro: err,
    })
  }
})

// Rota para criar uma nova partida
router.post("/", async (req, res, next) => {
  const { nomeMapa, imgMapa, data, score, idUsuario, times } = req.body
  const partida = new Partida({
    nomeMapa,
    imgMapa,
    data,
    score,
    idUsuario,
    times,
  })

  try {
    const novaPartida = await partida.save()
    res.status(201).json({
      mensagemSucesso: "Partida criada com sucesso",
      novaPartida,
    })
  } catch (err) {
    return res.status(500).json({
      mensagemErro: "Erro ao criar a partida",
      erro: err,
    })
  }
})

// Rota para atualizar o score de uma partida pelo ID
router.patch("/:id", async (req, res, next) => {
  const { score } = req.body // Desestruturação para pegar o score do corpo da requisição

  if (!score) {
    return res
      .status(400)
      .json({ mensagemErro: "O score é obrigatório para atualização." })
  }

  try {
    const partidaId = req.params.id

    // Atualiza apenas o campo 'score' da partida
    const partidaAtualizada = await Partida.findByIdAndUpdate(
      partidaId,
      { $set: { score } }, // Atualiza o score
      { new: true } // Retorna o documento atualizado
    )

    if (!partidaAtualizada) {
      return res.status(404).json({ mensagemErro: "Partida não encontrada" })
    }

    res.status(200).json({
      mensagemSucesso: `Partida ${partidaId} atualizada com sucesso`,
      partidaAtualizada,
    })
  } catch (err) {
    res.status(500).json({
      mensagemErro: "Erro ao atualizar a partida",
      erro: err,
    })
  }
})

export default router
