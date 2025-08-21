import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <div>
      <div className="container">
        <footer className="py-3 my-4">
          <ul className="nav justify-content-center border-bottom pb-3 mb-3">
            <li className="nav-item"><Link to="/home" className="nav-link px-2 text-body-secondary">Home</Link></li>
            <li className="nav-item"><Link to="/product" className="nav-link px-2 text-body-secondary">Product</Link></li>
            <li className="nav-item"><Link to="/movies" className="nav-link px-2 text-body-secondary">Movies</Link></li>
          </ul>
          <p className="text-center text-body-secondary">© 2025 Company, Inc</p>
        </footer>
      </div>
    </div>
  )
}

export default Footer
