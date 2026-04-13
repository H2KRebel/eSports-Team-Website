import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import './Store.css'

function Store() {
  const navigate = useNavigate()
  const [cart, setCart] = useState([])
  const [isCartOpen, setIsCartOpen] = useState(false)

  const products = [
    {
      id: 1,
      name: 'H2K Gaming Jersey',
      price: 49.99,
      image: '👕',
      description: 'Official team jersey with player signatures',
      category: 'Apparel'
    },
    {
      id: 2,
      name: 'H2K Gaming Mousepad',
      price: 24.99,
      image: '🖱️',
      description: 'Large gaming mousepad with team logo',
      category: 'Accessories'
    },
    {
      id: 3,
      name: 'H2K Team Hoodie',
      price: 59.99,
      image: '🧥',
      description: 'Comfortable hoodie with embroidered logo',
      category: 'Apparel'
    },
    {
      id: 4,
      name: 'H2K Gaming Headset',
      price: 79.99,
      image: '🎧',
      description: 'Professional gaming headset with team branding',
      category: 'Accessories'
    },
    {
      id: 5,
      name: 'H2K Team Cap',
      price: 19.99,
      image: '🧢',
      description: 'Stylish cap with adjustable strap',
      category: 'Apparel'
    },
    {
      id: 6,
      name: 'H2K Keyboard',
      price: 129.99,
      image: '⌨️',
      description: 'Mechanical gaming keyboard with RGB lighting',
      category: 'Accessories'
    },
    {
      id: 7,
      name: 'H2K Team Poster',
      price: 14.99,
      image: '🖼️',
      description: 'High-quality poster featuring the team',
      category: 'Merchandise'
    },
    {
      id: 8,
      name: 'H2K Water Bottle',
      price: 12.99,
      image: '💧',
      description: 'Insulated water bottle with team logo',
      category: 'Merchandise'
    }
  ]

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem('cart') || '[]')
    setCart(savedCart)
    
    // Listen for custom event to open cart from navbar
    const handleOpenCart = () => {
      setIsCartOpen(true)
    }
    
    window.addEventListener('openCart', handleOpenCart)
    
    return () => {
      window.removeEventListener('openCart', handleOpenCart)
    }
  }, [])

  const addToCart = (product) => {
    const updatedCart = [...cart]
    const existingItem = updatedCart.find(item => item.id === product.id)
    
    if (existingItem) {
      existingItem.quantity += 1
    } else {
      updatedCart.push({ ...product, quantity: 1 })
    }
    
    setCart(updatedCart)
    localStorage.setItem('cart', JSON.stringify(updatedCart))
    setIsCartOpen(true)
  }

  const removeFromCart = (productId) => {
    const updatedCart = cart.filter(item => item.id !== productId)
    setCart(updatedCart)
    localStorage.setItem('cart', JSON.stringify(updatedCart))
  }

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId)
      return
    }
    
    const updatedCart = cart.map(item =>
      item.id === productId ? { ...item, quantity: newQuantity } : item
    )
    setCart(updatedCart)
    localStorage.setItem('cart', JSON.stringify(updatedCart))
  }

  const getTotalPrice = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const getCartCount = () => {
    return cart.reduce((sum, item) => sum + item.quantity, 0)
  }

  return (
    <div className="store-page">
      <div className="store-hero">
        <div className="container">
          <h1 className="page-title">Official Store</h1>
          <p className="page-subtitle">
            Gear up with official H2K Gaming merchandise
          </p>
        </div>
      </div>

      <div className="container">
        <div className="store-header">
          <h2 className="store-title">Featured Products</h2>
          <button 
            className="cart-toggle-btn"
            onClick={() => setIsCartOpen(!isCartOpen)}
          >
            Cart ({getCartCount()})
          </button>
        </div>

        <div className="store-content">
          <div className="products-grid">
            {products.map((product) => (
              <div key={product.id} className="product-card">
                <div className="product-image">{product.image}</div>
                <div className="product-info">
                  <span className="product-category">{product.category}</span>
                  <h3 className="product-name">{product.name}</h3>
                  <p className="product-description">{product.description}</p>
                  <div className="product-footer">
                    <span className="product-price">${product.price.toFixed(2)}</span>
                    <button 
                      className="btn-add-cart"
                      onClick={() => addToCart(product)}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className={`cart-sidebar ${isCartOpen ? 'open' : ''}`}>
            <div className="cart-header">
              <h2>Shopping Cart</h2>
              <button 
                className="cart-close"
                onClick={() => setIsCartOpen(false)}
              >
                ×
              </button>
            </div>
            
            <div className="cart-items">
              {cart.length === 0 ? (
                <div className="cart-empty">
                  <p>Your cart is empty</p>
                  <p className="cart-empty-sub">Add items to get started!</p>
                </div>
              ) : (
                <>
                  {cart.map((item) => (
                    <div key={item.id} className="cart-item">
                      <div className="cart-item-image">{item.image}</div>
                      <div className="cart-item-details">
                        <h4>{item.name}</h4>
                        <p>${item.price.toFixed(2)}</p>
                        <div className="cart-item-controls">
                          <button 
                            className="qty-btn"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          >
                            −
                          </button>
                          <span className="qty-value">{item.quantity}</span>
                          <button 
                            className="qty-btn"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          >
                            +
                          </button>
                          <button 
                            className="remove-btn"
                            onClick={() => removeFromCart(item.id)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </>
              )}
            </div>

            {cart.length > 0 && (
              <div className="cart-footer">
                <div className="cart-total">
                  <span>Total:</span>
                  <span className="total-price">${getTotalPrice().toFixed(2)}</span>
                </div>
                <button 
                  className="btn-checkout"
                  onClick={() => {
                    setIsCartOpen(false)
                    navigate('/checkout')
                  }}
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Store
