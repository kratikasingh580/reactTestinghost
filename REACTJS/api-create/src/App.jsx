import React from 'react'
import Navbar from './Components/navbar'
import { Routes, Route } from 'react-router-dom'
import Home from './Components/Home'
import Products from './Components/Products'
import Movies from './Components/Movies'
import Footer from './Components/Footer'

const App = () => {
  return (
    <div>
      <Navbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/product' element={<Products />} />
        <Route path='/movies' element={<Movies />} />
      </Routes>
      <Footer/>
    </div>
  )
}

export default App
