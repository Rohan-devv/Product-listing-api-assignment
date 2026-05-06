import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [products, setProducts] = useState([])
  const [status, setStatus] = useState('idle')

  useEffect(() => {
    async function fetchProducts() {
      setStatus('loading')

      try {
        const response = await fetch('https://api.freeapi.app/api/v1/public/randomproducts')
        if (!response.ok) {
          throw new Error(`Fetch error: ${response.status} ${response.statusText}`)
        }

        const data = await response.json()
        const items = data?.data?.data ?? []
        setProducts(items)
        setStatus('success')
      } catch (error) {
        console.error(error)
        setStatus('error')
      }
    }

    fetchProducts()
  }, [])  // }, []); bhai ye effect already run ho chuka hai, dubara mat chala


  const statusMessage =
    status === 'loading'
      ? 'Loading products...'
      : status === 'error'
      ? 'Unable to load products. Please try again.'
      : `${products.length} products loaded`

  return (
    <main className="app-shell">
      <section className="hero-card">
        <div>
          <p className="eyebrow">Product Listing</p>
          <h1>Random products loaded from the API</h1>
          <p className="hero-copy">
            This page renders the actual API payload for each product, including
            title, brand, category, price, rating, and image.
          </p>
        </div>
        <div className={`status-pill ${status}`}>{statusMessage}</div>
      </section>

      {status === 'error' && (
        <div className="error-message">
          There was a problem fetching products. Refresh to try again.
        </div>
      )}

      <section className="product-grid">
        {products.map((product) => (
          <article key={product.id} className="product-card">
            <img
              className="product-image"
              src={product.thumbnail}
              alt={product.title}
              loading="lazy"
            />

            <div className="product-card-body">
              <div className="product-meta">
                <span className="product-brand">{product.brand}</span>
                <span className="product-category">{product.category}</span>
              </div>

              <h2 className="product-title">{product.title}</h2>
              <p className="product-description">{product.description}</p>

              <div className="product-details">
                <span className="product-price">${product.price}</span>
                <span className="product-rating">{product.rating.toFixed(1)} ★</span>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}

export default App
