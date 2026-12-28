import { Component, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import FloatingWhatsApp from './components/FloatingWhatsApp.jsx'
import FloatingCall from './components/FloatingCall.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Properties from './pages/Properties.jsx'
import PropertyDetails from './pages/PropertyDetails.jsx'
import Contact from './pages/Contact.jsx'
import NotFound from './pages/NotFound.jsx'

class PageErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false, error: null }
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, info) {
    console.error('Page rendering error:', error, info)
  }

  render() {
    if (this.state.hasError) {
      return (
        <section className='my-10 min-h-[55vh] rounded-3xl border border-red-200 bg-white p-8'>
          <p className='text-sm font-semibold uppercase tracking-widest text-red-600'>Page loading error</p>
          <h2 className='mt-3 text-2xl font-semibold text-slate-900'>We could not display this page.</h2>
          <p className='mt-3 text-sm text-slate-600'>
            Please refresh the page. Error details: {this.state.error?.message || 'Unknown rendering error'}
          </p>
          <a href='/' className='mt-6 inline-flex rounded-full bg-orange-500 px-5 py-3 text-sm font-semibold text-white'>
            Return to Home
          </a>
        </section>
      )
    }

    return this.props.children
  }
}

function ScrollToTop() {
  const { pathname, search } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname, search])

  return null
}

export default function App() {
  return (
    <div className='min-h-screen bg-slate-50 text-slate-900'>
      <ScrollToTop />
      <Navbar />
      <main className='mx-auto min-h-[55vh] max-w-7xl px-4 pb-20 pt-24 sm:px-6 lg:px-8'>
        <PageErrorBoundary>
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/properties' element={<Properties />} />
            <Route path='/properties/:id' element={<PropertyDetails />} />
            <Route path='/about' element={<About />} />
            <Route path='/contact' element={<Contact />} />
            <Route path='*' element={<NotFound />} />
          </Routes>
        </PageErrorBoundary>
      </main>
      <Footer />
      <FloatingWhatsApp />
      <FloatingCall />
    </div>
  )
}
