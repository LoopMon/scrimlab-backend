import express from "express"
import Time from "../models/times.js"

const router = express.Router()

// GET - Buscar todos os times
router.get("/", async (req, res) => {
  try {
    const times = await Time.find({}).populate("jogadores")
    res.status(200).json({
      mensagemSucesso: "Times recuperados com sucesso",
      times: times,
    })
  } catch (err) {
    res.status(500).json({
      mensagemErro: "Erro ao buscar os times",
      erro: err,
    })
  }
})

// GET - Buscar um time por ID
router.get("/:id", async (req, res) => {
  try {
    const timeId = req.params.id
    const time = await Time.findById(timeId).populate("jogadores")

    if (!time) {
      return res.status(404).json({ mensagemErro: "Time não encontrado" })
    }

    res.status(200).json({
      mensagemSucesso: "Time recuperado com sucesso",
      time: time,
    })
  } catch (err) {
    res.status(500).json({
      mensagemErro: "Erro ao buscar o time",
      erro: err,
    })
  }
})

// POST - Criar um novo time
router.post("/", async (req, res) => {
  const novoTime = new Time({
    nome: req.body.nome,
    imagem: req.body.imagem,
    pais: req.body.pais,
    jogadores: req.body.jogadores,
  })

  try {
    const timeSalvo = await novoTime.save()
    res.status(201).json({
      mensagemSucesso: "Time criado com sucesso",
      time: timeSalvo,
    })
  } catch (err) {
    res.status(500).json({
      mensagemErro: "Erro ao salvar o time",
      erro: err,
    })
  }
})

export default router
