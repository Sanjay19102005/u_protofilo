import express from 'express'
import cors from 'cors'
import { randomUUID } from 'crypto'

const app = express()
const port = Number(process.env.PORT) || 3002

app.use(cors())
app.use(express.json())

const messages = []

// GET all messages
app.get('/api/messages', (_req, res) => {
  res.json(messages)
})

// POST a new message
app.post('/api/messages', (req, res) => {
  const { text, sender = 'user' } = req.body

  if (!text || typeof text !== 'string' || !text.trim()) {
    return res.status(400).json({ error: 'Message text is required.' })
  }

  const newMessage = {
    id: randomUUID(),
    text: text.trim(),
    sender,
    createdAt: new Date().toISOString(),
  }

  messages.push(newMessage)
  res.status(201).json(newMessage)
})

app.listen(port, () => {
  console.log(`Messaging server running on http://localhost:${port}`)
})
