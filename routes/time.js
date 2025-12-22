import express from "express"
import Time from "../models/times.js"

const router = express.Router()

// GET - Buscar todos os times
router.get("/", async (req, res) => {
  try {
    const times = await Time.find({}).populate("jogadores")
    res.status(200).json({
      message: "Times recuperados com sucesso",
      data: times,
    })
  } catch (err) {
    res.status(500).json({
      message: "Erro ao buscar os times",
      error: err,
    })
  }
})

// GET - Buscar um time por ID
router.get("/:id", async (req, res) => {
  try {
    const timeId = req.params.id
    const time = await Time.findById(timeId).populate("jogadores")

    if (!time) {
      return res.status(404).json({ message: "Time não encontrado" })
    }

    res.status(200).json({
      message: "Time recuperado com sucesso",
      data: time,
    })
  } catch (err) {
    res.status(500).json({
      message: "Erro ao buscar o time",
      error: err,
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
      message: "Time criado com sucesso",
      data: timeSalvo,
    })
  } catch (err) {
    res.status(500).json({
      message: "Erro ao salvar o time",
      error: err,
    })
  }
})

export default router
