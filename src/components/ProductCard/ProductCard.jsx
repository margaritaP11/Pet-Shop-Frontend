import { Link } from 'react-router-dom'
import styles from './ProductCard.module.css'
import { useDispatch } from 'react-redux'
import { addToCart } from '../../redux/cartSlice'
import React, { useState } from 'react'

const ProductCard = ({ product, linkState }) => {
  const dispatch = useDispatch()
  const [added, setAdded] = useState(false)

  console.log('👉 product:', product)
  const { id, title, image, price, discont_price } = product
  const discountPercent =
    price && discont_price
      ? Math.round((1 - discont_price / price) * 100)
      : null

  const handleAddToCart = (e) => {
    e.preventDefault()
    e.stopPropagation()
    dispatch(addToCart(product))
    setAdded(true)
  }

  return (
    <div className={styles.card}>
      <Link to={`/product/${id}`} state={linkState} className={styles.link}>
        <div className={styles.imageWrapper}>
          <img
            src={`http://localhost:3333${image}`}
            alt={title}
            className={styles.image}
          />

          {discountPercent && (
            <span className={styles.discountBadge}>-{discountPercent}%</span>
          )}
          <button
            className={`${styles.addBtn} ${added ? styles.added : ''}`}
            onClick={handleAddToCart}
            disabled={added}
          >
            {added ? 'Added' : 'Add to cart'}
          </button>
        </div>
        <div className={styles.info}>
          <p className={styles.title}>{title}</p>
          <div className={styles.priceBlock}>
            {discont_price || price ? (
              <>
                <span className={styles.cardPrice}>
                  ${discont_price || price}
                </span>
                {discont_price && price && (
                  <span className={styles.oldPrice}>${price}</span>
                )}
              </>
            ) : (
              <span className={styles.unavailable}>Ожидается доставка</span>
            )}
          </div>
        </div>
      </Link>
    </div>
  )
}

export default ProductCard
