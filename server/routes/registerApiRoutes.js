import express from 'express'
import mongoose from 'mongoose'
import Order from '../models/Order.js'
import User from '../models/User.js'
import Player from '../models/Player.js'
import GameMatch from '../models/Match.js'
import NewsPost from '../models/NewsPost.js'
import PageView from '../models/PageView.js'
import FanSignup from '../models/FanSignup.js'
import { authenticate, requireRole, signToken } from '../middleware/auth.js'
import { upload, uploadDir } from '../config/multer.js'

const editorOrAdmin = requireRole('admin', 'editor')
const adminOnly = requireRole('admin')

export function registerApiRoutes(app) {
  app.use('/uploads', express.static(uploadDir))

  app.get('/api/health', (req, res) => {
    const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected'
    res.json({
      status: 'OK',
      message: 'Server is running',
      database: dbStatus,
      timestamp: new Date().toISOString(),
    })
  })

  // ——— Public reads ———
  app.get('/api/players', async (req, res) => {
    try {
      const { game } = req.query
      const q = game ? { game: String(game) } : {}
      const players = await Player.find(q).sort({ game: 1, sortOrder: 1 })
      res.json({ success: true, players })
    } catch (error) {
      console.error(error)
      res.status(500).json({ success: false, message: 'Failed to load players' })
    }
  })

  app.get('/api/matches', async (req, res) => {
    try {
      const { section } = req.query
      const q = section ? { section: String(section) } : {}
      const matches = await GameMatch.find(q).sort({ section: 1, sortOrder: 1 })
      res.json({ success: true, matches })
    } catch (error) {
      console.error(error)
      res.status(500).json({ success: false, message: 'Failed to load matches' })
    }
  })

  app.get('/api/news', async (req, res) => {
    try {
      const posts = await NewsPost.find().sort({ publishedAt: -1 })
      res.json({ success: true, posts })
    } catch (error) {
      console.error(error)
      res.status(500).json({ success: false, message: 'Failed to load news' })
    }
  })

  app.post('/api/analytics/page-view', async (req, res) => {
    try {
      const pathName = req.body?.path || '/'
      await PageView.create({ path: String(pathName).slice(0, 512) })
      res.json({ success: true })
    } catch (error) {
      console.error(error)
      res.status(500).json({ success: false })
    }
  })

  app.post('/api/fans/signup', async (req, res) => {
    try {
      const email = req.body?.email
      if (!email || typeof email !== 'string') {
        return res.status(400).json({ success: false, message: 'Email is required' })
      }
      try {
        await FanSignup.create({ email: email.trim(), source: req.body?.source || 'footer' })
      } catch (e) {
        if (e.code === 11000) {
          return res.json({ success: true, message: 'Already on the list' })
        }
        throw e
      }
      res.status(201).json({ success: true, message: 'Thanks for signing up' })
    } catch (error) {
      console.error(error)
      res.status(500).json({ success: false, message: 'Could not save signup' })
    }
  })

  // ——— Auth ———
  app.post('/api/auth/register', async (req, res) => {
    try {
      if (process.env.ALLOW_PUBLIC_SIGNUP === 'false') {
        return res.status(403).json({ success: false, message: 'Registration is disabled' })
      }
      const { email, password, name } = req.body || {}
      if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Email and password required' })
      }
      const pw = String(password)
      if (pw.length < 8) {
        return res.status(400).json({ success: false, message: 'Password must be at least 8 characters' })
      }
      const passwordHash = await User.hashPassword(pw)
      const user = await User.create({
        email: String(email).toLowerCase().trim(),
        passwordHash,
        role: 'editor',
        name: name ? String(name).trim() : '',
      })
      const token = signToken(user)
      res.status(201).json({
        success: true,
        token,
        user: {
          id: user._id,
          email: user.email,
          role: user.role,
          name: user.name,
        },
      })
    } catch (error) {
      if (error.code === 11000) {
        return res.status(400).json({ success: false, message: 'That email is already registered' })
      }
      console.error(error)
      res.status(500).json({ success: false, message: 'Could not create account' })
    }
  })

  app.post('/api/auth/login', async (req, res) => {
    try {
      const { email, password } = req.body || {}
      if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Email and password required' })
      }
      const user = await User.findOne({ email: String(email).toLowerCase().trim() })
      if (!user || !(await user.comparePassword(password))) {
        return res.status(401).json({ success: false, message: 'Invalid credentials' })
      }
      const token = signToken(user)
      res.json({
        success: true,
        token,
        user: {
          id: user._id,
          email: user.email,
          role: user.role,
          name: user.name,
        },
      })
    } catch (error) {
      console.error(error)
      res.status(500).json({ success: false, message: 'Login failed' })
    }
  })

  app.get('/api/auth/me', authenticate, (req, res) => {
    res.json({
      success: true,
      user: {
        id: req.user._id,
        email: req.user.email,
        role: req.user.role,
        name: req.user.name,
      },
    })
  })

  // ——— Admin analytics ———
  app.get('/api/admin/analytics', authenticate, editorOrAdmin, async (req, res) => {
    try {
      const since = new Date()
      since.setDate(since.getDate() - 7)
      const [pageViewsWeek, pageViewsTotal, signupsTotal, recentSignups] = await Promise.all([
        PageView.countDocuments({ createdAt: { $gte: since } }),
        PageView.countDocuments(),
        FanSignup.countDocuments(),
        FanSignup.find().sort({ createdAt: -1 }).limit(12).select('email createdAt source'),
      ])
      const byPath = await PageView.aggregate([
        { $match: { createdAt: { $gte: since } } },
        { $group: { _id: '$path', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 12 },
      ])
      res.json({
        success: true,
        analytics: {
          pageViewsLast7Days: pageViewsWeek,
          pageViewsTotal,
          fanSignupsTotal: signupsTotal,
          topPathsWeek: byPath.map((r) => ({ path: r._id, count: r.count })),
          recentFanSignups: recentSignups,
        },
      })
    } catch (error) {
      console.error(error)
      res.status(500).json({ success: false, message: 'Failed to load analytics' })
    }
  })

  // ——— CMS: players ———
  app.post('/api/admin/players', authenticate, editorOrAdmin, async (req, res) => {
    try {
      const p = await Player.create(req.body)
      res.status(201).json({ success: true, player: p })
    } catch (error) {
      console.error(error)
      res.status(400).json({ success: false, message: error.message || 'Create failed' })
    }
  })

  app.put('/api/admin/players/:id', authenticate, editorOrAdmin, async (req, res) => {
    try {
      const p = await Player.findByIdAndUpdate(req.params.id, req.body, { new: true })
      if (!p) return res.status(404).json({ success: false, message: 'Not found' })
      res.json({ success: true, player: p })
    } catch (error) {
      console.error(error)
      res.status(400).json({ success: false, message: error.message || 'Update failed' })
    }
  })

  app.delete('/api/admin/players/:id', authenticate, editorOrAdmin, async (req, res) => {
    try {
      const r = await Player.findByIdAndDelete(req.params.id)
      if (!r) return res.status(404).json({ success: false, message: 'Not found' })
      res.json({ success: true })
    } catch (error) {
      console.error(error)
      res.status(500).json({ success: false, message: 'Delete failed' })
    }
  })

  // ——— CMS: matches ———
  app.post('/api/admin/matches', authenticate, editorOrAdmin, async (req, res) => {
    try {
      const m = await GameMatch.create(req.body)
      res.status(201).json({ success: true, match: m })
    } catch (error) {
      console.error(error)
      res.status(400).json({ success: false, message: error.message || 'Create failed' })
    }
  })

  app.put('/api/admin/matches/:id', authenticate, editorOrAdmin, async (req, res) => {
    try {
      const m = await GameMatch.findByIdAndUpdate(req.params.id, req.body, { new: true })
      if (!m) return res.status(404).json({ success: false, message: 'Not found' })
      res.json({ success: true, match: m })
    } catch (error) {
      console.error(error)
      res.status(400).json({ success: false, message: error.message || 'Update failed' })
    }
  })

  app.delete('/api/admin/matches/:id', authenticate, editorOrAdmin, async (req, res) => {
    try {
      const r = await GameMatch.findByIdAndDelete(req.params.id)
      if (!r) return res.status(404).json({ success: false, message: 'Not found' })
      res.json({ success: true })
    } catch (error) {
      console.error(error)
      res.status(500).json({ success: false, message: 'Delete failed' })
    }
  })

  // ——— CMS: news ———
  app.post('/api/admin/news', authenticate, editorOrAdmin, async (req, res) => {
    try {
      const post = await NewsPost.create(req.body)
      res.status(201).json({ success: true, post })
    } catch (error) {
      console.error(error)
      res.status(400).json({ success: false, message: error.message || 'Create failed' })
    }
  })

  app.put('/api/admin/news/:id', authenticate, editorOrAdmin, async (req, res) => {
    try {
      const post = await NewsPost.findByIdAndUpdate(req.params.id, req.body, { new: true })
      if (!post) return res.status(404).json({ success: false, message: 'Not found' })
      res.json({ success: true, post })
    } catch (error) {
      console.error(error)
      res.status(400).json({ success: false, message: error.message || 'Update failed' })
    }
  })

  app.delete('/api/admin/news/:id', authenticate, editorOrAdmin, async (req, res) => {
    try {
      const r = await NewsPost.findByIdAndDelete(req.params.id)
      if (!r) return res.status(404).json({ success: false, message: 'Not found' })
      res.json({ success: true })
    } catch (error) {
      console.error(error)
      res.status(500).json({ success: false, message: 'Delete failed' })
    }
  })

  // ——— Media upload ———
  app.post('/api/admin/media', authenticate, editorOrAdmin, (req, res) => {
    upload.single('file')(req, res, (err) => {
      if (err) {
        return res.status(400).json({ success: false, message: err.message || 'Upload failed' })
      }
      if (!req.file) {
        return res.status(400).json({ success: false, message: 'No file' })
      }
      const publicUrl = `/uploads/${req.file.filename}`
      res.status(201).json({
        success: true,
        url: publicUrl,
        filename: req.file.filename,
      })
    })
  })

  // ——— User management (admin only) ———
  app.get('/api/admin/users', authenticate, adminOnly, async (req, res) => {
    try {
      const users = await User.find().select('-passwordHash').sort({ createdAt: -1 })
      res.json({ success: true, users })
    } catch (error) {
      console.error(error)
      res.status(500).json({ success: false, message: 'Failed to list users' })
    }
  })

  app.post('/api/admin/users', authenticate, adminOnly, async (req, res) => {
    try {
      const { email, password, role, name } = req.body || {}
      if (!email || !password) {
        return res.status(400).json({ success: false, message: 'Email and password required' })
      }
      const passwordHash = await User.hashPassword(String(password))
      const user = await User.create({
        email: String(email).toLowerCase().trim(),
        passwordHash,
        role: role === 'admin' ? 'admin' : 'editor',
        name: name || '',
      })
      res.status(201).json({
        success: true,
        user: { id: user._id, email: user.email, role: user.role, name: user.name },
      })
    } catch (error) {
      if (error.code === 11000) {
        return res.status(400).json({ success: false, message: 'Email already exists' })
      }
      console.error(error)
      res.status(400).json({ success: false, message: error.message || 'Create failed' })
    }
  })

  app.patch('/api/admin/users/:id', authenticate, adminOnly, async (req, res) => {
    try {
      const { role, name } = req.body || {}
      const update = {}
      if (name !== undefined) update.name = name
      if (role === 'admin' || role === 'editor') update.role = role
      const user = await User.findByIdAndUpdate(req.params.id, update, { new: true }).select(
        '-passwordHash'
      )
      if (!user) return res.status(404).json({ success: false, message: 'Not found' })
      res.json({
        success: true,
        user: { id: user._id, email: user.email, role: user.role, name: user.name },
      })
    } catch (error) {
      console.error(error)
      res.status(400).json({ success: false, message: 'Update failed' })
    }
  })

  app.delete('/api/admin/users/:id', authenticate, adminOnly, async (req, res) => {
    try {
      if (req.user._id.toString() === req.params.id) {
        return res.status(400).json({ success: false, message: 'Cannot delete your own account' })
      }
      const r = await User.findByIdAndDelete(req.params.id)
      if (!r) return res.status(404).json({ success: false, message: 'Not found' })
      res.json({ success: true })
    } catch (error) {
      console.error(error)
      res.status(500).json({ success: false, message: 'Delete failed' })
    }
  })

  // ——— Orders (existing) ———
  app.post('/api/orders', async (req, res) => {
    try {
      if (mongoose.connection.readyState !== 1) {
        return res.status(503).json({
          success: false,
          message: 'Database not connected. Please check MongoDB connection.',
          error: 'MongoDB connection not established',
        })
      }

      const { items, shippingInfo, total } = req.body

      if (!items || !Array.isArray(items) || items.length === 0) {
        return res.status(400).json({
          success: false,
          message: 'Order must contain at least one item',
          error: 'Invalid items array',
        })
      }

      if (!shippingInfo || !shippingInfo.email || !shippingInfo.firstName) {
        return res.status(400).json({
          success: false,
          message: 'Shipping information is required',
          error: 'Missing shipping information',
        })
      }

      if (!total || total <= 0) {
        return res.status(400).json({
          success: false,
          message: 'Invalid order total',
          error: 'Total must be greater than 0',
        })
      }

      const order = new Order(req.body)
      const savedOrder = await order.save()

      res.status(201).json({
        success: true,
        orderId: savedOrder._id,
        message: 'Order placed successfully',
      })
    } catch (error) {
      console.error('Error creating order:', error)

      if (error.name === 'ValidationError') {
        return res.status(400).json({
          success: false,
          message:
            'Validation error: ' + Object.values(error.errors).map((e) => e.message).join(', '),
          error: error.message,
        })
      }

      res.status(500).json({
        success: false,
        message: 'Failed to create order',
        error: error.message,
      })
    }
  })

  app.get('/api/orders', async (req, res) => {
    try {
      const orders = await Order.find().sort({ orderDate: -1 })
      res.json({
        success: true,
        orders,
      })
    } catch (error) {
      console.error('Error fetching orders:', error)
      res.status(500).json({
        success: false,
        message: 'Failed to fetch orders',
        error: error.message,
      })
    }
  })

  app.get('/api/orders/:id', async (req, res) => {
    try {
      const order = await Order.findById(req.params.id)
      if (!order) {
        return res.status(404).json({
          success: false,
          message: 'Order not found',
        })
      }
      res.json({
        success: true,
        order,
      })
    } catch (error) {
      console.error('Error fetching order:', error)
      res.status(500).json({
        success: false,
        message: 'Failed to fetch order',
        error: error.message,
      })
    }
  })
}
