import React from 'react'
import { Link } from 'react-router-dom'
import styles from './NotFound.module.css'
import notFound from '../../assets/notFound.jpg'
const NotFound = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.errorCode}>
        <span>4</span>
        <img src={notFound} alt="Dog" className={styles.dogImage} />
        <span>4</span>
      </div>
      <h1 className={styles.title}>Page Not Found</h1>
      <p className={styles.message}>
        We’re sorry, the page you requested could not be found.
        <br />
        Please go back to the homepage.
      </p>
      <Link to="/" className={styles.homeButton}>
        Go Home
      </Link>
    </div>
  )
}

export default NotFound
