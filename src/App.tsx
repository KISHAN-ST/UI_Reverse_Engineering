import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { CartDrawer } from './components/CartDrawer/CartDrawer'
import { Footer } from './components/Footer/Footer'
import { Navbar } from './components/Navbar/Navbar'
import { Toast } from './components/common/Toast'
import { CataloguePage } from './pages/CataloguePage'
import { HomePage } from './pages/HomePage'
import { NotFoundPage } from './pages/NotFoundPage'
import { PlaceholderPage } from './pages/PlaceholderPage'
import { ProductPage } from './pages/ProductPage'
import { InfoPage } from './pages/InfoPage'
import { WishlistPage } from './pages/WishlistPage'

function ScrollManager() {
  const { pathname, hash, search } = useLocation()
  useEffect(() => {
    if (hash) {
      const id = hash.slice(1)
      // Wait a frame so the target section has rendered.
      const raf = requestAnimationFrame(() =>
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'center' }),
      )
      return () => cancelAnimationFrame(raf)
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
  }, [pathname, hash, search])
  return null
}

export default function App() {
  return (
    <>
      <a className="visually-hidden" href="#main">
        Skip to content
      </a>
      <ScrollManager />
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/shop" element={<CataloguePage />} />
          <Route path="/shop/:category" element={<CataloguePage />} />
          <Route path="/product/:id" element={<ProductPage />} />
          <Route path="/wishlist" element={<WishlistPage />} />
          <Route
            path="/signin"
            element={
              <PlaceholderPage
                eyebrow="Sign in"
                title="Accounts are coming soon"
                body="The sign-in screen has not been specified yet. Your bag and wishlist are saved on this device in the meantime."
              />
            }
          />
          <Route
            path="/pc-builder"
            element={
              <PlaceholderPage
                eyebrow="PC Builder"
                title="Build your rig — soon"
                body="The PC Builder has not been specified yet. This is a temporary placeholder."
              />
            }
          />
          <Route path="/info/:page" element={<InfoPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
      <Footer />
      <CartDrawer />
      <Toast />
    </>
  )
}
