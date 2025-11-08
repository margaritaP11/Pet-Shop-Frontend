import React from 'react'
import { Link } from 'react-router-dom'
import styles from './EmptyCart.module.css'
import PageSection from '../../../components/PageSection/PageSection'
const CartEmpty = () => {
  return (
    <PageSection>
      <div className={styles.cartEmpty}>
        <div className={styles.headerRow}></div>
        <p className={styles.message}>
          Looks like you have no items in your basket currently.
        </p>
        <Link to="/products" className={styles.primaryButton}>
          Continue Shopping
        </Link>
      </div>
    </PageSection>
  )
}

export default CartEmpty
