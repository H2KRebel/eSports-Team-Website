import mongoose from 'mongoose'

const fanSignupSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, lowercase: true, trim: true },
    source: { type: String, default: 'footer' },
  },
  { timestamps: true }
)

fanSignupSchema.index({ email: 1 }, { unique: true })

const FanSignup = mongoose.model('FanSignup', fanSignupSchema)

export default FanSignup
