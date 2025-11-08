import { useDispatch, useSelector } from 'react-redux'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

import { fetchAllProducts } from '../../redux/productsSlice'
import styles from './AllProducts.module.css'
import { productsSelectors } from '../../redux/productsSelectors'
import ProductFilters from '../../components/ProductFilters/ProductFilters'
import ProductCard from '../../components/ProductCard/ProductCard'
import PageSection from '../../components/PageSection/PageSection'

const selectFilteredAll = productsSelectors((state) => state.products.items)

const AllProducts = () => {
  const dispatch = useDispatch()
  const [showAll, setShowAll] = useState(false)

  const products = useSelector(selectFilteredAll)

  useEffect(() => {
    dispatch(fetchAllProducts())
  }, [dispatch])
  return (
    <PageSection>
      <div className={styles.tabs}>
        <Link to="/" className={styles.tab}>
          Main page
        </Link>
        <div className={styles.connector}></div>

        <span className={`${styles.tab} ${styles.active}`}>All products</span>
      </div>

      <h1 className={styles.pageTitle}>All products</h1>
      <ProductFilters />
      <div className={styles.productsWrapper}>
        {(showAll ? products : products.slice(0, 12)).map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            linkState={{ from: 'all-products' }}
          />
        ))}
      </div>
      {!showAll && products.length > 12 && (
        <button className={styles.showAllBtn} onClick={() => setShowAll(true)}>
          Show all products
        </button>
      )}
    </PageSection>
  )
}

export default AllProducts
