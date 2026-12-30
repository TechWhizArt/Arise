
import { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'

import { getProducts, getProductsByCategory } from '../services/productService'
import { getCategoryBySlug } from '../services/categoryService'

import ProductGrid from '../components/product/ProductGrid'

export default function Collection() {
  const { categorySlug, slug } = useParams()
  const currentSlug = categorySlug || slug

  const [category, setCategory] = useState(null)
  const [products, setProducts] = useState([])
  const [selectedFilter, setSelectedFilter] = useState('ALL')

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isActive = true

    async function loadCollection() {
      setLoading(true)
      setError('')

      try {
        if (!currentSlug) {
          const data = await getProducts()

          if (isActive) {
            setCategory(null)
            setProducts(data)
            setSelectedFilter('ALL')
          }

          return
        }

        const [categoryData, productData] = await Promise.all([
          getCategoryBySlug(currentSlug),
          getProductsByCategory(currentSlug)
        ])

        if (isActive) {
          setCategory(categoryData)
          setProducts(productData)
          setSelectedFilter('ALL')
        }
      } catch (err) {
        if (isActive) {
          setError(err.message || 'Unable to load this collection.')
        }
      } finally {
        if (isActive) {
          setLoading(false)
        }
      }
    }

    loadCollection()

    return () => {
      isActive = false
    }
  }, [currentSlug])

  async function handleFilterChange(filter) {
    setSelectedFilter(filter.name)
    setLoading(true)
    setError('')

    try {
      const data = await getProductsByCategory(filter.slug)
      setProducts(data)
    } catch (err) {
      setError(err.message || 'Unable to load products.')
    } finally {
      setLoading(false)
    }
  }

  return (
      <main className="collection-page">

        <header className="collection-header">
          <h1>
            {category?.name || 'All Products'}
          </h1>

          <p>
            Explore the Arise collection.
          </p>
        </header>

        {category?.subcategories?.length > 0 && (
            <nav className="collection-filters">
              <button
                  type="button"
                  className={
                    selectedFilter === 'ALL' ? 'active' : ''
                  }
                  onClick={() => handleFilterChange({
                    name: 'ALL',
                    slug: currentSlug
                  })}
              >
                ALL
              </button>

              {category.subcategories.map((subcategory) => (
                  <button
                      type="button"
                      key={subcategory.id}
                      className={
                        selectedFilter === subcategory.name
                            ? 'active'
                            : ''
                      }
                      onClick={() => handleFilterChange({
                        name: subcategory.name,
                        slug: subcategory.slug
                      })}
                  >
                    {subcategory.name}
                  </button>
              ))}
            </nav>
        )}

        {loading ? (
            <p className="collection-message">
              Loading products...
            </p>
        ) : error ? (
            <p className="collection-error">
              {error}
            </p>
        ) : (
            <ProductGrid products={products} />
        )}

      </main>
  )
}
