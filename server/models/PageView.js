import mongoose from 'mongoose'

const pageViewSchema = new mongoose.Schema(
  {
    path: { type: String, required: true },
  },
  { timestamps: true }
)

pageViewSchema.index({ createdAt: -1 })

const PageView = mongoose.model('PageView', pageViewSchema)

export default PageView
