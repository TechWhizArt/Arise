
import { Routes, Route } from 'react-router-dom'
import Home from '../pages/Home.jsx'
import About from '../pages/About.jsx'
import Contact from '../pages/Contact.jsx'
import Search from '../pages/Search.jsx'
import Products from '../pages/Products.jsx'
import ProductPage from '../components/product/ProductPage.jsx'
import Register from '../pages/Register.jsx'
import NotFound from '../pages/NotFound.jsx'
import Login from '../pages/Login.jsx'

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/our-story" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/search" element={<Search />} />
            <Route path="/products" element={<Products />} />
            <Route path="/products/:slug" element={<ProductPage />} />

            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />

            <Route path="*" element={<NotFound />} />
        </Routes>
    )
}

export default AppRoutes
