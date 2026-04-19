import mongoose from 'mongoose'

const matchSchema = new mongoose.Schema(
  {
    section: {
      type: String,
      enum: ['upcoming', 'result', 'bracket'],
      required: true,
    },
    dateLabel: { type: String, default: '' },
    matchDate: { type: Date },
    game: { type: String, required: true, trim: true },
    opponent: { type: String, default: '' },
    event: { type: String, default: '' },
    status: {
      type: String,
      enum: ['upcoming', 'live', 'finished'],
      default: 'upcoming',
    },
    scoreTeam: { type: Number },
    scoreOpponent: { type: Number },
    resultLabel: { type: String, default: '' },
    bracketTitle: { type: String, default: '' },
    bracketBody: { type: String, default: '' },
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
)

matchSchema.index({ section: 1, sortOrder: 1 })

const GameMatch = mongoose.model('GameMatch', matchSchema, 'matches')

export default GameMatch
