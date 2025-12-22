import express from "express"
import Jogador from "../models/jogadores.js"

const router = express.Router()

// GET - Buscar todos os jogadores
router.get("/", async (req, res) => {
  try {
    const jogadores = await Jogador.find({})
    res.status(200).json({
      message: "Jogadores recuperados com sucesso",
      data: jogadores,
    })
  } catch (err) {
    res.status(500).json({
      message: "Erro ao buscar os jogadores",
      error: err,
    })
  }
})

// POST - Criar um novo jogador
router.post("/", async (req, res) => {
  const novoJogador = new Jogador({
    nome: req.body.nome,
    imagem: req.body.imagem,
  })

  try {
    const jogadorSalvo = await novoJogador.save()
    res.status(201).json({
      message: "Jogador criado com sucesso",
      data: jogadorSalvo,
    })
  } catch (err) {
    res.status(500).json({
      message: "Erro ao salvar o jogador",
      error: err,
    })
  }
})

export default router
