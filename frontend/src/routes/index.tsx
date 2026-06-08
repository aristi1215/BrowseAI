import { createFileRoute } from '@tanstack/react-router'
import { useEffect } from 'react'
import { useProductStore } from '../stores/productStore'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  const { products, loading, error, fetchProducts } = useProductStore()

  useEffect(() => {
    void fetchProducts()
  }, [fetchProducts])

  return (
    <div>
      <h1 className="mb-4 text-2xl font-bold">Products</h1>

      {loading && <p className="text-gray-600">Loading...</p>}
      {error && <p className="text-red-600">{error}</p>}

      {!loading && !error && products.length === 0 && (
        <p className="text-gray-600">No products yet. Add some via the API.</p>
      )}

      <ul className="space-y-2">
        {products.map((product) => (
          <li key={product._id} className="rounded border border-gray-200 bg-white p-3">
            <span className="font-medium">{product.name}</span>
            <span className="text-gray-600"> — ${product.price} ({product.category})</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
