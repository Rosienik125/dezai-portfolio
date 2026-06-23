import { createContext, useState, useContext } from 'react'

const CartContext = createContext()

function CartProvider({ children }) {
  const [cartCount, setCartCount] = useState(0)
  const [theme, setTheme] = useState('dark')

  function addToCart() {
    setCartCount(cartCount + 1)
  }

  function toggleTheme() {
    setTheme(theme === 'light' ? 'dark' : 'light')
  }

  return (
    <CartContext.Provider value={{ cartCount, addToCart, theme, toggleTheme }}>
      {children}
    </CartContext.Provider>
  )
}

function useCart() {
  return useContext(CartContext)
}

function Header() {
  const { cartCount, theme, toggleTheme } = useCart()
  const isDark = theme === 'dark'

  return (
    <div style={{
      padding: '40px 20px',
      textAlign: 'center',
      backgroundColor: isDark ? '#0a0a0a' : '#ffffff',
      transition: 'all 0.3s ease'
    }}>
      <h2 style={{ color: '#71717a', fontSize: '0.9rem', marginBottom: '20px' }}>
        DAY 6 — Global State Management
      </h2>
      <h1 style={{ color: isDark ? '#fff' : '#1a1a1a', margin: '0 0 10px' }}>
        🛍️ E-Commerce Store
      </h1>
      <p style={{ color: isDark ? '#fff' : '#1a1a1a', opacity: 0.8 }}>
        🛒 Cart Items: <strong>{cartCount}</strong>
      </p>
      <button
        onClick={toggleTheme}
        style={{
          padding: '10px 24px',
          borderRadius: '20px',
          border: 'none',
          backgroundColor: isDark ? '#fff' : '#1a1a1a',
          color: isDark ? '#1a1a1a' : '#fff',
          cursor: 'pointer',
          fontWeight: '600'
        }}
      >
        {isDark ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </button>
    </div>
  )
}

function ProductList() {
  const { addToCart, theme } = useCart()
  const isDark = theme === 'dark'

  const products = [
    { name: 'Laptop', price: '₹55,000', emoji: '💻' },
    { name: 'Headphones', price: '₹1,500', emoji: '🎧' },
    { name: 'Office Chair', price: '₹4,500', emoji: '🪑' },
  ]

  return (
    <div style={{
      backgroundColor: isDark ? '#161616' : '#f5f5f7',
      minHeight: '300px',
      padding: '50px 20px'
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '20px',
        maxWidth: '700px',
        margin: '0 auto'
      }}>
        {products.map(product => (
          <div key={product.name} style={{
            backgroundColor: isDark ? '#1e1e1e' : '#fff',
            borderRadius: '14px',
            padding: '24px',
            textAlign: 'center',
            boxShadow: isDark ? '0 4px 16px rgba(0,0,0,0.3)' : '0 4px 16px rgba(0,0,0,0.08)'
          }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '10px' }}>{product.emoji}</div>
            <h3 style={{ color: isDark ? '#fff' : '#1a1a1a', margin: '0 0 6px' }}>{product.name}</h3>
            <p style={{ color: isDark ? '#aaa' : '#666', margin: '0 0 14px' }}>{product.price}</p>
            <button
              onClick={addToCart}
              style={{ padding: '8px 18px', borderRadius: '8px', border: 'none', backgroundColor: '#6366f1', color: '#fff', cursor: 'pointer', fontWeight: '600' }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

function Day6() {
  return (
    <CartProvider>
      <Header />
      <ProductList />
    </CartProvider>
  )
}

export default Day6