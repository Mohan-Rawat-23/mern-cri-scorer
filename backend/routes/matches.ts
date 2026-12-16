import { Router, type Request, type Response } from 'express'
import Match from '../models/Match.js'

const router = Router()

router.post('/', async (req: Request, res: Response) => {
  try {
    const match = await Match.create(req.body)
    res.status(201).json(match)
  } catch (error) {
    res.status(400).json({ message: error instanceof Error ? error.message : 'Invalid match data' })
  }
})

router.get('/:id', async (req: Request, res: Response) => {
  try {
    const match = await Match.findById(req.params.id)
    if (!match) return res.status(404).json({ message: 'Match not found' })
    res.json(match)
  } catch {
    res.status(400).json({ message: 'Invalid match id' })
  }
})

router.post('/:id/balls', async (req: Request, res: Response) => {
  try {
    const match = await Match.findById(req.params.id)
    if (!match) return res.status(404).json({ message: 'Match not found' })
    const { kind, value, legal, label } = req.body
    if (typeof kind !== 'string' || typeof value !== 'number' || typeof legal !== 'boolean' || typeof label !== 'string') return res.status(400).json({ message: 'Invalid ball event' })
    if (!match.score) match.score = { runs: 0, wickets: 0, legalBalls: 0 }
    match.events.push({ kind, value, legal, label })
    match.score.runs += value
    match.score.wickets += kind === 'wicket' ? 1 : 0
    match.score.legalBalls += legal ? 1 : 0
    await match.save()
    res.status(201).json(match)
  } catch (error) {
    res.status(400).json({ message: error instanceof Error ? error.message : 'Unable to record ball' })
  }
})

router.post('/:id/undo', async (req: Request, res: Response) => {
  try {
    const match = await Match.findById(req.params.id)
    if (!match || match.events.length === 0) return res.status(400).json({ message: 'No ball to undo' })
    const event = match.events.pop()
    if (event) {
      if (!match.score) match.score = { runs: 0, wickets: 0, legalBalls: 0 }
      match.score.runs -= event.value
      match.score.wickets -= event.kind === 'wicket' ? 1 : 0
      match.score.legalBalls -= event.legal ? 1 : 0
    }
    await match.save()
    res.json(match)
  } catch (error) {
    res.status(400).json({ message: error instanceof Error ? error.message : 'Unable to undo ball' })
  }
})

export default router
