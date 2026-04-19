import mongoose from 'mongoose'

const newsPostSchema = new mongoose.Schema(
  {
    category: { type: String, required: true, trim: true },
    title: { type: String, required: true, trim: true },
    excerpt: { type: String, default: '' },
    body: { type: String, default: '' },
    publishedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
)

newsPostSchema.index({ publishedAt: -1 })

const NewsPost = mongoose.model('NewsPost', newsPostSchema)

export default NewsPost
