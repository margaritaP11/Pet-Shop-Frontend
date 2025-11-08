import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import styles from './CategoryProducts.module.css'
import ProductCard from '../../components/ProductCard/ProductCard'
import ProductFilters from '../../components/ProductFilters/ProductFilters'
import PageSection from '../../components/PageSection/PageSection'
import { useDispatch, useSelector } from 'react-redux'
import { setCategoryItems } from '../../redux/productsSlice'
import { productsSelectors } from '../../redux/productsSelectors'
import axios from 'axios'
import NotFound from '../NotFound/NotFound'

const CategoryProducts = () => {
  const { categoryId } = useParams()
  const [categoryTitle, setCategoryTitle] = useState('')
  const dispatch = useDispatch()
  const [hasError, setHasError] = useState(false)

  const selectFilteredCategory = productsSelectors(
    (state) => state.products.categoryItems
  )

  const products = useSelector(selectFilteredCategory)

  useEffect(() => {
    axios
      .get(`http://localhost:3333/categories/${categoryId}`)
      .then((res) => {
        if (!res.data || !res.data.data || !Array.isArray(res.data.data)) {
          setHasError(true)
          return
        }

        setCategoryTitle(res.data.category?.title || 'Category')
        dispatch(setCategoryItems(res.data.data))
      })
      .catch((err) => {
        console.error('❌ Error loading products:', err)
        setHasError(true)
      })
  }, [categoryId, dispatch])
  if (hasError) {
    return <NotFound />
  }

  return (
    <PageSection>
      <div className={styles.tabs}>
        <Link to="/" className={styles.tab}>
          Main page
        </Link>
        <div className={styles.connector}></div>
        <Link to="/categories" className={styles.tab}>
          Categories
        </Link>
        <div className={styles.connector}></div>
        <span className={`${styles.tab} ${styles.active}`}>
          {categoryTitle}
        </span>
      </div>

      <h1 className={styles.titletDry}>{categoryTitle}</h1>

      <ProductFilters />

      <div className={styles.grid}>
        {products.slice(0, 8).map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            linkState={{ from: 'category', categoryTitle }}
          />
        ))}
      </div>
    </PageSection>
  )
}

export default CategoryProducts
