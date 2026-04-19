import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'
import { registerApiRoutes } from './routes/registerApiRoutes.js'
import { seedCms } from './seed/seedCms.js'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json({ limit: '2mb' }))

registerApiRoutes(app)

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/Vexxana'

mongoose
  .connect(MONGODB_URI)
  .then(async () => {
    console.log('Connected to MongoDB')
    await seedCms()
  })
  .catch((error) => {
    console.error('MongoDB connection error:', error)
  })

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})
