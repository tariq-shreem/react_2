import React from 'react'
import Navbar from './components/navbar/Navbar.jsx'
import Footer from './components/footer/Footer.jsx'
import { Route, Routes } from 'react-router-dom'
import Home from './components/home/Home.jsx'
import Products from './components/products/Products.jsx'
import Services from './components/services/Services.jsx'
import NotFound from './components/notFound/NotFound.jsx'
import Product from './components/product/Product.jsx'

export default function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/products' element={<Products />}></Route>
        <Route path='/services' element={<Services />}></Route>
        <Route path='/product/:id' element={<Product />}></Route>
        <Route path='/*' element={<NotFound />}></Route>
      </Routes>
      <Footer />
    </>
  )
}
