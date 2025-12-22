import express from "express"

const router = express.Router()

router.get("/", (req, res, next) => {
  res.status(200).json({
    message: "Back end do ScrimLab",
  })
})

export default router
