import mongoose from 'mongoose'

const playerSchema = new mongoose.Schema(
  {
    game: { type: String, required: true, trim: true },
    name: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    imageUrl: { type: String, default: '' },
    imageEmoji: { type: String, default: '👤' },
    achievements: [{ type: String }],
    sortOrder: { type: Number, default: 0 },
  },
  { timestamps: true }
)

playerSchema.index({ game: 1, sortOrder: 1 })

const Player = mongoose.model('Player', playerSchema)

export default Player
