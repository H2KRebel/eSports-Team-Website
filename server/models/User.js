import mongoose from 'mongoose'
import bcrypt from 'bcryptjs'

const userSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['admin', 'editor'], default: 'editor' },
    name: { type: String, default: '' },
  },
  { timestamps: true }
)

userSchema.methods.comparePassword = function comparePassword(plain) {
  return bcrypt.compare(plain, this.passwordHash)
}

userSchema.statics.hashPassword = async function hashPassword(plain) {
  return bcrypt.hash(plain, 10)
}

const User = mongoose.model('User', userSchema)

export default User
