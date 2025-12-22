import jwt from "jsonwebtoken"
import dotenv from "dotenv"

dotenv.config()

const auth = (req, res, next) => {
  const token = req.headers.authorization
  console.log(req.headers)

  if (!token) {
    return res.status(401).json({
      message: "Acesso negado",
    })
  }

  try {
    const decoded = jwt.verify(
      token.replace("Bearer ", ""),
      process.env.JWT_SECRET
    )

    req.userId = decoded.id

    next()
  } catch (err) {
    return res.status(401).json({
      message: "Token Inválido",
      error: err,
    })
  }
}

export default auth
