import React, { useState } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { setFilters } from '../../redux/productsSlice'
import styles from './ProductFilters.module.css'

const ProductFilters = ({ showDiscountCheckbox = true }) => {
  const filters = useSelector((state) => state.products.filters)
  const dispatch = useDispatch()
  const [sortOpen, setSortOpen] = useState(false)

  const sortOptions = [
    { value: 'default', label: 'by default' },
    { value: 'newest', label: 'newest' },
    { value: 'price-high', label: 'price: high-low' },
    { value: 'price-low', label: 'price: low-high' },
  ]

  const handleSortSelect = (value) => {
    dispatch(setFilters({ sort: value }))
    setSortOpen(false)
  }

  return (
    <>
      <div className={styles.filters}>
        <div className={styles.priceGroup}>
          <label className={styles.labelName}>Price</label>
          <input
            type="number"
            placeholder="from"
            value={filters.priceFrom}
            onChange={(e) =>
              dispatch(setFilters({ priceFrom: e.target.value }))
            }
            className={styles.priceInput}
          />
          <input
            type="number"
            placeholder="to"
            value={filters.priceTo}
            onChange={(e) => dispatch(setFilters({ priceTo: e.target.value }))}
            className={styles.priceInput}
          />
        </div>

        {showDiscountCheckbox && (
          <div className={styles.filterGroup}>
            <label className={styles.labelName}>Discounted items</label>
            <input
              className={styles.checkbox}
              type="checkbox"
              checked={filters.discountOnly}
              onChange={() =>
                dispatch(setFilters({ discountOnly: !filters.discountOnly }))
              }
            />
          </div>
        )}

        <div className={styles.sortGroup}>
          <label className={styles.labelName}>Sorted</label>
          <div className={styles.customSelectWrapper}>
            <div
              className={styles.customSelect}
              onClick={() => setSortOpen((prev) => !prev)}
            >
              {sortOptions.find((opt) => opt.value === filters.sort)?.label}
              <span className={styles.arrow}>{sortOpen ? '⌄' : '⌃'}</span>
            </div>

            {sortOpen && (
              <ul className={styles.selectList}>
                {sortOptions.map((opt) => (
                  <li
                    key={opt.value}
                    className={`${styles.selectItem} ${
                      filters.sort === opt.value ? styles.active : ''
                    }`}
                    onClick={() => handleSortSelect(opt.value)}
                  >
                    {opt.label}
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default ProductFilters
