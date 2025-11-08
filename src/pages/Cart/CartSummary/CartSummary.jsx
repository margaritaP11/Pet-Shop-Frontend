import React, { useState } from 'react'

import { useDispatch } from 'react-redux'
import { clearCart } from '../../../redux/cartSlice'
import styles from './CartSummary.module.css'
import OrderSuccess from '../OrderSuccess/OrderSuccess'

const CartSummary = ({ items }) => {
  const [formData, setFormData] = useState({ name: '', phone: '', email: '' })
  const [errors, setErrors] = useState({})
  const [showSuccess, setShowSuccess] = useState(false)
  const dispatch = useDispatch()

  const total = items.reduce(
    (sum, item) => sum + (item.discont_price || item.price) * item.quantity,
    0
  )

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone is required'
    } else if (!/^[\d\s()+-]{7,20}$/.test(formData.phone)) {
      newErrors.phone = 'Invalid phone format'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (
      !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(formData.email)
    ) {
      newErrors.email = 'Invalid email format'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const clientData = { ...formData }
    localStorage.setItem('clientData', JSON.stringify(clientData))

    // ✅ Проверка: выведем то, что реально сохранилось
    console.log(
      'Сохранилось в localStorage:',
      localStorage.getItem('clientData')
    )

    setShowSuccess(true)
    setFormData({ name: '', phone: '', email: '' })
  }

  const handleCloseSuccess = () => {
    setShowSuccess(false)
    dispatch(clearCart())
  }

  return (
    <div className={styles.summaryWrapper}>
      <div className={styles.summary}>
        <h2>Order details</h2>
        <p>{items.reduce((sum, item) => sum + item.quantity, 0)} items</p>
        <p>
          Total <span className={styles.price}>${total.toFixed(2)}</span>
        </p>

        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            type="text"
            name="name"
            placeholder="Name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <p className={styles.error}>{errors.name}</p>}

          <input
            type="tel"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
          />
          {errors.phone && <p className={styles.error}>{errors.phone}</p>}

          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <p className={styles.error}>{errors.email}</p>}

          <button type="submit">Order</button>
        </form>
      </div>

      {showSuccess && <OrderSuccess onClose={handleCloseSuccess} />}
    </div>
  )
}

export default CartSummary
