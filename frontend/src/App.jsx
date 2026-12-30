
import AnnouncementBar from './components/layout/AnnouncementBar'
import Header from './components/layout/Header'
import Footer from './components/layout/Footer.jsx'
import AppRoutes from './routes/AppRoutes.jsx'

import './styles/header.css'
import './styles/products.css'

function App() {
    return (
        <div className="storefront">

            <AnnouncementBar />

            <Header />

            <main id="main-content">
                <AppRoutes />
            </main>

            <Footer />

        </div>
    )
}

export default App
