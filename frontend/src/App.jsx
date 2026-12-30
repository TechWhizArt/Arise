import AnnouncementBar from './components/layout/AnnouncementBar'
import Header from './components/layout/Header'

import './styles/header.css'
import Footer from "./components/layout/Footer.jsx";
import AppRoutes from './routes/AppRoutes.jsx'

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
