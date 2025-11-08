import styles from './OrderSuccess.module.css'

import React from 'react'

const OrderSuccess = ({ onClose }) => {
  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <button className={styles.close} onClick={onClose}>
          ✕
        </button>
        <h3 className={styles.titleCong}> Congratulations!</h3>
        <p className={styles.textModal}>
          Your order has been successfully placed on the website.
        </p>
        <p className={styles.textModal}>
          A manager will contact you shortly to confirm your order.
        </p>
      </div>
    </div>
  )
}

export default OrderSuccess
