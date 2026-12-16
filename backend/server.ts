import cors from 'cors'
import dotenv from 'dotenv'
import express, { type Request, type Response } from 'express'
import connectDB from './config/db.js'
import matchesRouter from './routes/matches.js'

dotenv.config()

const app = express()
const port = Number(process.env.PORT) || 5000

app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173' }))
app.use(express.json())
app.use('/api/matches', matchesRouter)

app.get('/api/health', (_req: Request, res: Response) => {
  res.status(200).json({ status: 'ok' })
})

const startServer = async (): Promise<void> => {
  try {
    await connectDB()

    app.listen(port, () => {
      console.log(`Server running on port ${port}`)
    })
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : String(error)
    console.error(`Unable to start server: ${message}`)
    process.exit(1)
  }
}

startServer()
