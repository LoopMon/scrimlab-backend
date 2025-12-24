import express from "express"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import Usuario from "../models/usuarios.js"
import dotenv from "dotenv"

dotenv.config()

const router = express.Router()

router.get("/total-users", async (req, res) => {
  try {
    const usuarios = await Usuario.find({})
    const totalUsuarios = usuarios.length

    res.status(200).json({
      message: "Número total de usuários recuperado com sucesso",
      data: {
        total: totalUsuarios,
        usuarios,
      },
    })
  } catch (err) {
    return res.status(500).json({
      mensagemErro: "Erro ao buscar o total de usuários",
      error: err,
    })
  }
})

router.post("/signin", async (req, res) => {
  const { email, senha } = req.body
  try {
    const user = await Usuario.findOne({ email })

    if (!user) {
      return res.status(400).json({
        message: "Email ou Senha inválidos",
      })
    }

    const isMatch = await bcrypt.compare(senha, user.senha)

    if (!isMatch) {
      return res.status(400).json({
        message: "Email ou Senha inválidos",
      })
    }

    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
      expiresIn: "1d",
    })

    res.status(200).json({
      message: "Login realizado com sucesso",
      data: token,
    })
  } catch (err) {
    return res.status(500).json({
      mensagemErro: "Erro ao buscar o usuário",
      erro: err,
    })
  }
})

router.post("/signup", async (req, res) => {
  const { nome, email, senha } = req.body

  try {
    const usuarioExistente = await Usuario.findOne({ email })
    if (usuarioExistente) {
      return res.status(409).json({
        message: "Email já cadastrado",
      })
    }

    const salt = await bcrypt.genSalt(10)
    const hashPassword = await bcrypt.hash(senha, salt)

    const novoUsuario = new Usuario({ nome, email, senha: hashPassword })
    const usuarioSalvo = await novoUsuario.save()

    res.status(201).json({
      message: "Usuário cadastrado com sucesso",
      data: usuarioSalvo,
    })
  } catch (err) {
    return res.status(500).json({
      message: "Erro ao salvar o usuário",
      error: err,
    })
  }
})

export default router
