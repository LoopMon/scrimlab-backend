import express from "express"
import Time from "../models/times.js"
import Partida from "../models/partidas.js"
import TimeEmPartida from "../models/timesEmPartidas.js"

const router = express.Router()

// Rota para obter todas as partidas
router.get("/", async (req, res) => {
  try {
    const partidas = await Partida.find({})
    res.status(200).json({
      message: "Partidas recuperadas com sucesso",
      data: partidas,
    })
  } catch (err) {
    return res.status(500).json({
      message: "Erro ao buscar as partidas",
      error: err,
    })
  }
})

// Rota para obter uma partida por ID
router.get("/:id", async (req, res) => {
  try {
    const partidaId = req.params.id
    const partida = await Partida.findById(partidaId).populate({
      path: "times",
      populate: [
        {
          path: "idTime",
          select: "nome imagem pais",
        },
        {
          path: "estatisticas.idJogador",
        },
      ],
    })

    if (!partida) {
      return res.status(404).json({ mensagemErro: "Partida não encontrada" })
    }

    return res.status(200).json({
      message: "Partida recuperada com sucesso",
      data: partida,
    })
  } catch (err) {
    return res.status(500).json({
      message: "Erro ao buscar a partida",
      error: err,
    })
  }
})

// Rota para obter partidas pelo mapa
router.get("/mapa/:mapa", async (req, res) => {
  try {
    const mapaProcurado = req.params.mapa
    const partidas = await Partida.find({ mapa: mapaProcurado })

    if (partidas.length <= 0) {
      return res.status(404).json({
        message: "Partidas com o mapa especificado não encontrada",
      })
    }

    res.status(200).json({
      message: "Partidas recuperadas com sucesso",
      data: partidas,
    })
  } catch (err) {
    return res.status(500).json({
      message: "Erro ao buscar a partida",
      error: err,
    })
  }
})

// Rota para criar uma nova partida
router.post("/", async (req, res) => {
  const { idUsuarioCriador, mapa, data, score, times } = req.body

  try {
    if (!times || times.length !== 2) {
      return res.status(400).json({
        message: "É necessário informar exatamente dois times",
      })
    }

    const primeiroTime = await Time.findById(times[0]).populate("jogadores")
    const segundoTime = await Time.findById(times[1]).populate("jogadores")

    if (!primeiroTime || !segundoTime) {
      return res.status(404).json({
        message: "Time não encontrado",
      })
    }

    let estatisticas = []
    for (let jogador of primeiroTime.jogadores) {
      // Dados fictícios
      const estatisticasJogador = {
        idJogador: jogador._id,
        abates: Math.floor(Math.random() * 31),
        mortes: Math.floor(Math.random() * 31),
        assistencias: Math.floor(Math.random() * 31),
      }
      estatisticas.push(estatisticasJogador)
    }

    const novoPrimeiroTimeEmPartida = await new TimeEmPartida({
      idTime: primeiroTime._id,
      estatisticas,
    }).save()

    estatisticas = []
    for (let jogador of segundoTime.jogadores) {
      // Dados fictícios
      const estatisticasJogador = {
        idJogador: jogador._id,
        abates: Math.floor(Math.random() * 31),
        mortes: Math.floor(Math.random() * 31),
        assistencias: Math.floor(Math.random() * 31),
      }
      estatisticas.push(estatisticasJogador)
    }

    const novoSegundoTimeEmPartida = await new TimeEmPartida({
      idTime: segundoTime._id,
      estatisticas,
    }).save()

    const [dia, mes, ano] = req.body.data.split("/")
    const dataFormatada = new Date(`${ano}-${mes}-${dia}`)

    const novaPartida = await new Partida({
      idUsuarioCriador,
      mapa,
      data: dataFormatada,
      score,
      times: [novoPrimeiroTimeEmPartida._id, novoSegundoTimeEmPartida._id],
    }).save()

    return res.status(201).json({
      message: "Partida criada com sucesso",
      data: novaPartida,
    })
  } catch (err) {
    return res.status(500).json({
      message: "Erro ao criar uma partida",
      error: err,
    })
  }
})

// Rota para atualizar o score de uma partida pelo ID
router.patch("/:id", async (req, res) => {
  const { score } = req.body
  const { id } = req.params.id

  if (!score) {
    return res.status(400).json({
      message: "O score é obrigatório para atualização",
    })
  }

  const scoreRegex = /^\d{1,2}:\d{1,2}$/
  if (!scoreRegex.test(score)) {
    return res.status(400).json({
      message: "Formato de score inválido. Use o padrão 13:11",
    })
  }

  try {
    // Atualiza apenas o campo 'score' da partida
    const partidaAtualizada = await Partida.findByIdAndUpdate(
      id,
      { $set: { score } }, // Atualiza o score
      { new: true } // Retorna o documento atualizado
    )

    if (!partidaAtualizada) {
      return res.status(404).json({ message: "Partida não encontrada" })
    }

    return res.status(200).json({
      message: "Score da partida atualizado com sucesso",
      data: partidaAtualizada,
    })
  } catch (err) {
    return res.status(500).json({
      message: "Erro ao atualizar a partida",
      error: err,
    })
  }
})

export default router
