import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'

import { fetchAllProducts } from '../../redux/productsSlice'
import { productsSelectors } from '../../redux/productsSelectors'
import styles from './DiscountedProducts.module.css'

import ProductFilters from '../../components/ProductFilters/ProductFilters'
import ProductCard from '../../components/ProductCard/ProductCard'
import PageSection from '../../components/PageSection/PageSection'

const selectFilteredDiscounted = productsSelectors((state) =>
  state.products.items.filter((item) => item.discont_price)
)

const DiscountedProducts = () => {
  const dispatch = useDispatch()
  const discountedProducts = useSelector(selectFilteredDiscounted)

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
        <span className={`${styles.tab} ${styles.active}`}>All sales</span>
      </div>
      <h1 className={styles.pageTitle}>Discounted items</h1>
      <ProductFilters showDiscountCheckbox={false} />
      <div className={styles.productsWrapper}>
        {discountedProducts.slice(0, 8).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </PageSection>
  )
}

export default DiscountedProducts
