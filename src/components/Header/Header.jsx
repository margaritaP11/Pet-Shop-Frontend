import React from 'react'
import { NavLink } from 'react-router-dom'
import logo from '../../assets/logo.svg'
import icon from '../../assets/icon.svg'
import styles from './Header.module.css'
import { useSelector } from 'react-redux'

export default function Header() {
  const cartCount = useSelector((state) => state.cart.items.length)
  return (
    <header className={styles.header}>
      <div className={styles.left}>
        <NavLink to="/" className={styles.logoLink}>
          <img className={styles.logo} src={logo} alt="Logo" />
        </NavLink>
      </div>
      <nav className={styles.nav}>
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.active}` : styles.link
          }
        >
          Main Page
        </NavLink>
        <NavLink
          to="/categories"
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.active}` : styles.link
          }
        >
          Categories
        </NavLink>
        <NavLink
          to="/products"
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.active}` : styles.link
          }
        >
          All Products
        </NavLink>
        <NavLink
          to="/discounts"
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.active}` : styles.link
          }
        >
          All Sales
        </NavLink>
      </nav>
      <div className={styles.right}>
        <NavLink to="/cart" className={styles.cart}>
          <img src={icon} alt="Cart" />
          {cartCount > 0 && <span className={styles.badge}>{cartCount}</span>}
        </NavLink>
      </div>
    </header>
  )
}
