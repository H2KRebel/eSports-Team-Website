import mongoose from 'mongoose'

const orderSchema = new mongoose.Schema({
  items: [{
    id: Number,
    name: String,
    price: Number,
    quantity: Number,
    image: String,
    description: String,
    category: String
  }],
  shippingInfo: {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required: true },
    zipCode: { type: String, required: true },
    country: { type: String, required: true }
  },
  total: { type: Number, required: true },
  orderDate: { type: Date, default: Date.now },
  status: { 
    type: String, 
    enum: ['pending', 'processing', 'shipped', 'delivered', 'cancelled'],
    default: 'pending'
  }
}, {
  timestamps: true
})

const Order = mongoose.model('Order', orderSchema)

export default Order
