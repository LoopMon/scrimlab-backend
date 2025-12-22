import express from "express"
import Jogador from "../models/jogadores.js"

const router = express.Router()

// GET - Buscar todos os jogadores
router.get("/", async (req, res) => {
  try {
    const jogadores = await Jogador.find({})
    res.status(200).json({
      mensagemSucesso: "Jogadores recuperados com sucesso",
      jogadores: jogadores,
    })
  } catch (err) {
    res.status(500).json({
      mensagemErro: "Erro ao buscar os jogadores",
      erro: err,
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
      mensagemSucesso: "Jogador criado com sucesso",
      jogador: jogadorSalvo,
    })
  } catch (err) {
    res.status(500).json({
      mensagemErro: "Erro ao salvar o jogador",
      erro: err,
    })
  }
})

export default router
