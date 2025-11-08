import { useEffect, useState } from 'react'
import axios from 'axios'
import { Link } from 'react-router-dom'
import styles from './Categories.module.css'
import PageSection from '../../components/PageSection/PageSection'
import NotFound from '../NotFound/NotFound'

const Categories = () => {
  const [categories, setCategories] = useState([])
  const [hasError, setHasError] = useState(false)
  useEffect(() => {
    axios
      .get('http://localhost:3333/categories/all')
      .then((res) => setCategories(res.data))
      .catch((err) => {
        console.error('Error loading categories', err)
        setHasError(true)
      })
  }, [])

  if (hasError) {
    return <NotFound />
  }
  return (
    <PageSection>
      <div className={styles.tabs}>
        <Link to="/" className={styles.tab}>
          Main page
        </Link>
        <div className={styles.connector}></div>

        <span className={`${styles.tab} ${styles.active}`}>Categories</span>
      </div>

      <h1 className={styles.pageTitle}>Categories</h1>
      <div className={styles.grid}>
        {categories.map(({ id, title, image }) => (
          <Link to={`/categories/${id}`} key={id} className={styles.card}>
            <img
              src={`http://localhost:3333${image}`}
              alt={title}
              className={styles.cardImage}
            />
            <p className={styles.cardTitle}>{title}</p>
          </Link>
        ))}
      </div>
    </PageSection>
  )
}

export default Categories
