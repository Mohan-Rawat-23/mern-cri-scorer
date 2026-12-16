import mongoose, { type InferSchemaType } from 'mongoose'

const ballEventSchema = new mongoose.Schema({
  kind: { type: String, required: true },
  value: { type: Number, required: true },
  legal: { type: Boolean, required: true },
  label: { type: String, required: true },
}, { _id: false })

const matchSchema = new mongoose.Schema({
  teamA: { type: String, required: true, trim: true },
  teamB: { type: String, required: true, trim: true },
  teamAColor: { type: String, required: true },
  teamBColor: { type: String, required: true },
  selectedOvers: { type: Number, required: true, min: 1, max: 50 },
  rules: { type: mongoose.Schema.Types.Mixed, required: true },
  toss: { type: mongoose.Schema.Types.Mixed, required: true },
  battingFirstTeam: { type: String, enum: ['A', 'B'], required: true },
  bowlingFirstTeam: { type: String, enum: ['A', 'B'], required: true },
  status: { type: String, enum: ['in-progress', 'completed'], default: 'in-progress' },
  currentInnings: { type: Number, default: 1 },
  score: { runs: { type: Number, default: 0 }, wickets: { type: Number, default: 0 }, legalBalls: { type: Number, default: 0 } },
  events: { type: [ballEventSchema], default: [] },
}, { timestamps: true })

export type MatchDocument = InferSchemaType<typeof matchSchema>
export default mongoose.model('Match', matchSchema)
