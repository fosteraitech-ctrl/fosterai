import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Suspense, lazy, useEffect } from 'react'
import './App.css'
// Home is loaded eagerly since it's the entry point for most visitors; every other
// route is code-split so visiting one page doesn't download JS for all the others.
import Home from './pages/home/Home';

const Login = lazy(() => import('./pages/login/Login'));
const JoiningForm = lazy(() => import('./components/JoiningForm'));
const ServicesHub = lazy(() => import('./pages/services/ServicesHub'));
const ServiceDetail = lazy(() => import('./pages/services/ServiceDetail'));
const ProductsHub = lazy(() => import('./pages/products/ProductsHub'));
const ProductDetail = lazy(() => import('./pages/products/ProductDetail'));
const TalentHub = lazy(() => import('./pages/talent/TalentHub'));
const BlogHub = lazy(() => import('./pages/blog/BlogHub'));
const BlogDetail = lazy(() => import('./pages/blog/BlogDetail'));

const RouteFallback = () => (
  <div className="flex min-h-screen items-center justify-center text-sm text-slate-400">Loading…</div>
);

function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      const scrollToTarget = () => {
        const target = document.getElementById(id)
        if (target) {
          const y = target.getBoundingClientRect().top + window.scrollY - 90
          window.scrollTo({ top: y, behavior: 'smooth' })
          return true
        }
        return false
      }
      if (!scrollToTarget()) {
        const timeout = setTimeout(scrollToTarget, 150)
        return () => clearTimeout(timeout)
      }
      return
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname, hash])

  return null
}

function App() {
  return (
    <>
      <ScrollToTop />
      <Suspense fallback={<RouteFallback />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/joining-form" element={<JoiningForm />} />
          <Route path="/services" element={<ServicesHub />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/products" element={<ProductsHub />} />
          <Route path="/products/:slug" element={<ProductDetail />} />
          <Route path="/talent" element={<TalentHub />} />
          <Route path="/blog" element={<BlogHub />} />
          <Route path="/blog/:slug" element={<BlogDetail />} />
          <Route path="/about" element={<Navigate to="/#about" replace />} />
          <Route path="/courses" element={<Navigate to="/talent" replace />} />
          <Route path="/teams" element={<Navigate to="/#team" replace />} />
          <Route path="/trainers" element={<Navigate to="/#team" replace />} />
          <Route path="/our-trainees" element={<Navigate to="/#team" replace />} />
          <Route path="/contactus" element={<Navigate to="/#contact" replace />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </>
  )
}

export default App
