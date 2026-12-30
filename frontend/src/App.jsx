import AnnouncementBar from './components/layout/AnnouncementBar'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer.jsx'
import AppRoutes from './routes/AppRoutes.jsx'
import SideCart from './components/cart/SideCart.jsx'
import { CartProvider } from './context/CartContext.jsx'

import './styles/header.css'
import './styles/products.css'

function App() {
    return (
        <CartProvider>
            <div className="storefront">

                <AnnouncementBar />

                <Header />

                <main id="main-content">
                    <AppRoutes />
                </main>

                <Footer />

                <SideCart onCheckout={(items) => console.log(items)} />

            </div>
        </CartProvider>
    )
}

export default App