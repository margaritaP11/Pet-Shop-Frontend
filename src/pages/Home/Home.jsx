import { useNavigate } from 'react-router-dom'
import fotoCats from '../../assets/cats.jpg'
import styles from './Home.module.css'
import CategoryPreview from './CategoryPreview/CategoryPreview'
import DiscountForm from './DiscountForm/DiscountForm'
import SalePreview from './SalePreview/SalePreview'
const Home = () => {
  const navigate = useNavigate()
  return (
    <div className={styles.banner}>
      <img src={fotoCats} alt="cats" className={styles.image} />
      <div className={styles.overlay}>
        <h1 className={styles.title}>
          Amazing Discounts <br></br> on Pets Products!
        </h1>
        <button
          className={styles.button}
          onClick={() => navigate('/discounts')}
        >
          Check out
        </button>
      </div>
      <CategoryPreview />
      <DiscountForm />
      <SalePreview />
    </div>
  )
}

export default Home
