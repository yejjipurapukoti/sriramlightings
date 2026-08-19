import { useState, lazy, Suspense } from 'react'
import { AnimatePresence } from 'framer-motion'
import Loader from './components/Loader/Loader'
import Navbar from './components/Navbar/Navbar'
import Chatbot from './components/Chatbot/Chatbot'
import CustomCursor from './components/Cursor/CustomCursor'

const Hero             = lazy(() => import('./components/Hero/Hero'))
const DesignersMarquee = lazy(() => import('./components/DesignersMarquee/DesignersMarquee'))
const About            = lazy(() => import('./components/About/About'))
const EventShowcase    = lazy(() => import('./components/EventShowcase/EventShowcase'))
const WeddingStory     = lazy(() => import('./components/WeddingStory/WeddingStory'))
const FiberWorks       = lazy(() => import('./components/FiberWorks/FiberWorks'))
const FlowerDecoration = lazy(() => import('./components/FlowerDecoration/FlowerDecoration'))
const Services         = lazy(() => import('./components/Services/Services'))
const Gallery          = lazy(() => import('./components/Gallery/Gallery'))
const Staff            = lazy(() => import('./components/Staff/Staff'))
const Testimonials     = lazy(() => import('./components/Testimonials/Testimonials'))
const Statistics       = lazy(() => import('./components/Statistics/Statistics'))
const CTA              = lazy(() => import('./components/CTA/CTA'))
const Contact          = lazy(() => import('./components/Contact/Contact'))
const Footer           = lazy(() => import('./components/Footer/Footer'))

function Fallback({ h = '60vh', bg = '#F7F3EE' }) {
  return <div style={{ minHeight: h, background: bg }} aria-hidden="true" />
}

export default function App() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      <AnimatePresence>
        {!loaded && <Loader onComplete={() => setLoaded(true)} />}
      </AnimatePresence>

      {loaded && (
        <>
          <CustomCursor />
          <Navbar />

          <main>
            {/* 1 — Hero (dark burgundy) */}
            <Suspense fallback={<Fallback h="100vh" bg="#4A1F2A" />}>
              <Hero />
            </Suspense>

            {/* 2 — Designers marquee strip (ivory) */}
            <Suspense fallback={<Fallback h="8vh" bg="#F7F3EE" />}>
              <DesignersMarquee />
            </Suspense>

            {/* 3 — About (ivory) */}
            <Suspense fallback={<Fallback h="80vh" bg="#F7F3EE" />}>
              <About />
            </Suspense>

            {/* 4 — Events showcase (cream) */}
            <Suspense fallback={<Fallback h="80vh" bg="#EDE5DC" />}>
              <EventShowcase />
            </Suspense>

            {/* 5 — Wedding storytelling (burgundy) */}
            <Suspense fallback={<Fallback h="100vh" bg="#4A1F2A" />}>
              <WeddingStory />
            </Suspense>

            {/* 6 — Fiber Works (burgundy dark) */}
            <Suspense fallback={<Fallback h="80vh" bg="#4A1F2A" />}>
              <FiberWorks />
            </Suspense>

            {/* 7 — Flower & Cloth Decoration (ivory) */}
            <Suspense fallback={<Fallback h="80vh" bg="#F7F3EE" />}>
              <FlowerDecoration />
            </Suspense>

            {/* 8 — Services (ivory) */}
            <Suspense fallback={<Fallback h="80vh" bg="#F7F3EE" />}>
              <Services />
            </Suspense>

            {/* 9 — Gallery (cream) */}
            <Suspense fallback={<Fallback h="80vh" bg="#EDE5DC" />}>
              <Gallery />
            </Suspense>

            {/* 10 — Staff / Team (cream dark) */}
            <Suspense fallback={<Fallback h="80vh" bg="#EDE5DC" />}>
              <Staff />
            </Suspense>

            {/* 11 — Testimonials (blush) */}
            <Suspense fallback={<Fallback h="60vh" bg="#E8CFC8" />}>
              <Testimonials />
            </Suspense>

            {/* 12 — Statistics (burgundy) */}
            <Suspense fallback={<Fallback h="20vh" bg="#4A1F2A" />}>
              <Statistics />
            </Suspense>

            {/* 13 — CTA (burgundy) */}
            <Suspense fallback={<Fallback h="60vh" bg="#4A1F2A" />}>
              <CTA />
            </Suspense>

            {/* 14 — Contact (ivory) */}
            <Suspense fallback={<Fallback h="80vh" bg="#F7F3EE" />}>
              <Contact />
            </Suspense>
          </main>

          {/* 15 — Footer (burgundy) */}
          <Suspense fallback={<Fallback h="30vh" bg="#4A1F2A" />}>
            <Footer />
          </Suspense>

          <Chatbot />
        </>
      )}
    </>
  )
}
