import React from 'react'
import styles from './CartItems.module.css'
import { useDispatch } from 'react-redux'
import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from '../../../redux/cartSlice'

const CartItems = ({ items }) => {
  const dispatch = useDispatch()
  return (
    <div>
      <div className={styles.items}>
        {items.map((item) => {
          const price = item.discont_price || item.price
          const total = price * item.quantity

          return (
            <div key={item.id} className={styles.item}>
              <img
                src={`http://localhost:3333${item.image}`}
                alt={item.title}
              />
              <div className={styles.details}>
                <div className={styles.nameRow}>
                  <p className={styles.name}>{item.title}</p>
                  <button
                    className={styles.remove}
                    onClick={() => dispatch(removeFromCart(item.id))}
                  >
                    ✕
                  </button>
                </div>

                <div className={styles.counterRow}>
                  <div className={styles.quantityBlock}>
                    <button
                      className={styles.quantityButton}
                      onClick={() => dispatch(decreaseQuantity(item.id))}
                    >
                      –
                    </button>
                    <span className={styles.quantityDisplay}>
                      {item.quantity}
                    </span>
                    <button
                      className={styles.quantityButton}
                      onClick={() => dispatch(increaseQuantity(item.id))}
                    >
                      +
                    </button>
                  </div>
                  <p className={styles.price}>${total}</p>
                  {item.discont_price && item.price && (
                    <p className={styles.oldPrice}>${item.price}</p>
                  )}
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default CartItems
