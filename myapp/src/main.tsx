import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import AddProduct from './pages/products/AddProduct'
import './pages/products/AddProduct.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AddProduct />
  </StrictMode>,
)