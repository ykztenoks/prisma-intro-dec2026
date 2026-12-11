import express from "express"
import morgan from "morgan"
import "dotenv/config"
import prisma from "./prisma-client/prisma-client.ts"
import cors from "cors"

const app = express()
app.use(express.json())
app.use(morgan("dev"))
app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }))

app.get("/", async (req, res) => {
  try {
    res.status(200).json({ message: "We are live" })
  } catch (error) {
    console.log(error)
    res.status(500).json("Error here")
  }
})

app.get("/users", async (req, res) => {
  try {
    const response = await prisma.user.findMany()

    return res.status(200).json(response)
  } catch (error) {
    console.log(error)
    res.status(500).json("Error here")
  }
})

app.post("/users", async (req, res) => {
  try {
    const { name, email, age } = req.body

    const response = await prisma.user.create({ data: { name, email, age } })

    return res.status(201).json({ message: "created", created: response })
  } catch (error) {
    console.log(error)
    res.status(500).json("Error here")
  }
})

app.post("/posts", async (req, res) => {
  try {
    const { title, post, ownerId } = req.body

    const response = await prisma.post.create({
      data: { title, post, ownerId },
    })

    return res.status(201).json({ message: "created", created: response })
  } catch (error) {
    console.log(error)
  }
})

app.get("/posts", async (req, res) => {
  try {
    const response = await prisma.post.findMany({ include: { owner: true } })

    return res.status(200).json(response)
  } catch (error) {
    console.log(error)
    res.status(500).json("Error here")
  }
})
app.listen(process.env.PORT, () => {
  console.clear()
  console.log("Server up and running on port " + process.env.PORT)
})
