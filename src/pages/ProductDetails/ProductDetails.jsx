import { useEffect, useState } from 'react'
import { useParams, Link, useLocation } from 'react-router-dom'
import axios from 'axios'
import styles from './ProductDetails.module.css'
import { useDispatch } from 'react-redux'
import { addToCart } from '../../redux/cartSlice'
import PageSection from '../../components/PageSection/PageSection'

const ProductDetails = () => {
  const { productId } = useParams()
  const [product, setProduct] = useState(null)
  const [mainImage, setMainImage] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [isExpanded, setIsExpanded] = useState(false)
  const dispatch = useDispatch()
  const location = useLocation()
  const [added, setAdded] = useState(false)

  const from = location.state?.from
  const categoryTitle = location.state?.categoryTitle

  useEffect(() => {
    axios
      .get(`http://localhost:3333/products/${productId}`)
      .then((res) => {
        const item = Array.isArray(res.data) ? res.data[0] : res.data
        setProduct(item)
        const allImages = item.images?.length ? item.images : [item.image]
        setMainImage(allImages[0])
      })
      .catch((err) => console.error('Error loading product:', err))
  }, [productId])

  if (!product) return <p>Loading...</p>

  const {
    title,
    images = [],
    image,
    price,
    discont_price,
    description,
  } = product

  const discountPercent =
    price && discont_price
      ? Math.round((1 - discont_price / price) * 100)
      : null

  const totalPrice =
    typeof discont_price === 'number' && typeof quantity === 'number'
      ? discont_price * quantity
      : 0

  const rawImages = images.length ? images : [image]
  const allImages =
    rawImages.length >= 3
      ? rawImages.slice(0, 3)
      : [...rawImages, ...Array(3 - rawImages.length).fill(rawImages[0])]

  const handleAddToCart = () => {
    dispatch(addToCart({ ...product, quantity }))
    setAdded(true)
  }

  const MAX_LENGTH = 450
  const isLongText = description?.length > MAX_LENGTH
  const visibleText =
    isExpanded || !isLongText
      ? description
      : description.slice(0, MAX_LENGTH) + '...'

  return (
    <PageSection className={styles.productSection}>
      <div className={styles.menuTabs}>
        <Link to="/" className={styles.tab}>
          Main page
        </Link>
        <div className={styles.connector}></div>

        {from === 'all-products' && (
          <>
            <Link to="/products" className={styles.tab}>
              All products
            </Link>
            <div className={styles.connector}></div>
          </>
        )}

        {from === 'category' && (
          <>
            <Link to="/categories" className={styles.tab}>
              Categories
            </Link>
            <div className={styles.connector}></div>
            <span className={styles.tab}>{categoryTitle}</span>
            <div className={styles.connector}></div>
          </>
        )}

        <span className={`${styles.tab} ${styles.active}`}>
          {product.title}
        </span>
      </div>

      <div className={styles.productGrid}>
        <div className={styles.thumbnails}>
          {allImages.map((img, index) => (
            <img
              key={index}
              src={`http://localhost:3333${img}`}
              alt={`Thumbnail ${index + 1}`}
              className={`${styles.thumbnail} ${
                mainImage === img ? styles.activeThumbnail : ''
              }`}
              onClick={() => setMainImage(img)}
            />
          ))}
        </div>

        <div className={styles.imageWrapper}>
          <img
            src={`http://localhost:3333${mainImage}`}
            alt={title}
            className={styles.productImage}
            onError={(e) => {
              if (!e.target.dataset.fallback) {
                e.target.src = '/fallback.jpg'
                e.target.dataset.fallback = 'true'
              }
            }}
          />
        </div>

        <div className={styles.productInfo}>
          <h1 className={styles.productTitle}>{title}</h1>

          <div className={styles.priceBlock}>
            <span className={styles.newPrice}>${totalPrice.toFixed(2)}</span>
            <span className={styles.oldPrice}>${price}</span>
            {discountPercent && (
              <span className={styles.discount}>-{discountPercent}%</span>
            )}
          </div>

          <div className={styles.counterRow}>
            <div className={styles.quantityBlock}>
              <button
                className={styles.quantityButton}
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                −
              </button>
              <span className={styles.quantityDisplay}>{quantity}</span>
              <button
                className={styles.quantityButton}
                onClick={() => setQuantity((q) => q + 1)}
              >
                +
              </button>
            </div>

            <button
              className={`${styles.addBtn} ${added ? styles.added : ''}`}
              onClick={handleAddToCart}
              disabled={added}
            >
              {added ? 'Added' : 'Add to cart'}
            </button>
          </div>

          <div className={styles.descriptionBlock}>
            <h3 className={styles.titleDecription}>Description</h3>
            <p className={styles.descriptionText}>{visibleText}</p>
            {isLongText && !isExpanded && (
              <button
                className={styles.readMoreButton}
                onClick={() => setIsExpanded(true)}
              >
                Read more
              </button>
            )}
          </div>
        </div>
      </div>
    </PageSection>
  )
}

export default ProductDetails
