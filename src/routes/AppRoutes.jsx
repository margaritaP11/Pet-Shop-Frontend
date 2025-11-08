import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'

import Layout from '../components/Layout/Layout'
import Home from '../pages/Home/Home'
import Categories from '../pages/Categories/Categories'
import CategoryProducts from '../pages/CategoryProducts/CategoryProducts'
import AllProducts from '../pages/AllProducts/AllProducts'
import DiscountedProducts from '../pages/DiscountedProducts/DiscountedProducts'
import ProductDetails from '../pages/ProductDetails/ProductDetails'
import Cart from '../pages/Cart/Cart'

import NotFound from '../pages/NotFound/NotFound'

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="categories" element={<Categories />} />
        <Route path="categories/:categoryId" element={<CategoryProducts />} />
        <Route path="products" element={<AllProducts />} />
        <Route path="discounts" element={<DiscountedProducts />} />
        <Route path="product/:productId" element={<ProductDetails />} />
        <Route path="cart" element={<Cart />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
