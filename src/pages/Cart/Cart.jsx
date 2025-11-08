import { useSelector } from 'react-redux'
import CartEmpty from './CartEmpty/CartEmpty'
import CartItems from './CartItems/CartItems'
import CartSummary from './CartSummary/CartSummary'
import styles from './Cart.module.css'
import PageSection from '../../components/PageSection/PageSection'
import { Link } from 'react-router-dom'

const Cart = () => {
  const cartItems = useSelector((state) => state.cart.items)

  return (
    <PageSection>
      <div className={styles.titleBlock}>
        <h1 className={styles.title}>Shopping cart</h1>
        <div className={styles.line}></div>
        <Link to="/products" className={styles.backButton}>
          Back to the store
        </Link>
      </div>

      {cartItems.length === 0 ? (
        <CartEmpty />
      ) : (
        <div className={styles.cartFilled}>
          <CartItems items={cartItems} />
          <CartSummary items={cartItems} />
        </div>
      )}
    </PageSection>
  )
}

export default Cart
