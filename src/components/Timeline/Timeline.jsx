import { useRef, useEffect, useState } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useInView } from '../../hooks/useInView'

const steps = [
  {
    number: '01',
    title: 'Tell Us Your Vision',
    description:
      'Share your ideas, dreams, and details. We listen with care, understand your story, and begin shaping the blueprint for your perfect celebration.',
    icon: VisionIcon,
  },
  {
    number: '02',
    title: 'We Design The Experience',
    description:
      'Our creative team crafts a bespoke event concept — mood boards, décor themes, lighting palettes, and stage designs tailored exclusively to you.',
    icon: DesignIcon,
  },
  {
    number: '03',
    title: 'We Plan Every Detail',
    description:
      'From vendor coordination to timeline management, we handle every micro-detail with precision so nothing is left to chance.',
    icon: PlanIcon,
  },
  {
    number: '04',
    title: 'You Enjoy The Celebration',
    description:
      'On the day, you are fully present — laughing, dancing, making memories. We work invisibly behind the scenes to ensure everything is flawless.',
    icon: CelebrationIcon,
  },
]

export default function Timeline() {
  const sectionRef = useRef(null)
  const lineRef = useRef(null)
  const { ref: headerRef, hasEntered: headerVisible } = useInView({ threshold: 0.2 })
  const [lineHeight, setLineHeight] = useState(0)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.8', 'end 0.2'],
  })

  // Drive the SVG line draw from scroll
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (v) => {
      setLineHeight(v)
    })
    return unsubscribe
  }, [scrollYProgress])

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative py-28 md:py-36 bg-midnight-800 overflow-hidden"
      aria-label="How it works section"
    >
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <OrnamentBackground />
      </div>

      <div className="section-padding">
        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20 text-center"
        >
          <div className="flex items-center justify-center gap-3 mb-6">
            <span className="divider-gold" />
            <span className="font-body text-xs tracking-[0.4em] uppercase text-gold/70">The Journey</span>
            <span className="divider-gold" />
          </div>
          <h2 className="heading-display text-5xl md:text-6xl lg:text-7xl text-cream">
            How We Bring Your
            <br />
            <em className="text-gradient-gold not-italic">Vision to Life.</em>
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="relative max-w-4xl mx-auto">
          {/* Animated vertical line */}
          <div
            ref={lineRef}
            className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gold/10 md:-translate-x-px"
            aria-hidden="true"
          >
            <motion.div
              className="absolute top-0 left-0 right-0 bg-gradient-to-b from-gold via-gold/60 to-gold/20 origin-top"
              style={{ scaleY: lineHeight, transformOrigin: 'top' }}
            />
          </div>

          {steps.map((step, i) => (
            <TimelineStep key={step.number} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}

function TimelineStep({ step, index }) {
  const { ref, hasEntered } = useInView({ threshold: 0.4 })
  const isEven = index % 2 === 0
  const Icon = step.icon

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: isEven ? -30 : 30 }}
      animate={hasEntered ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`relative flex items-start gap-8 mb-16 last:mb-0 ${
        isEven ? 'md:flex-row' : 'md:flex-row-reverse'
      } flex-row`}
    >
      {/* Left/Right content */}
      <div
        className={`hidden md:flex flex-1 ${isEven ? 'justify-end pr-12' : 'justify-start pl-12'}`}
      >
        {isEven && <StepCard step={step} hasEntered={hasEntered} />}
      </div>

      {/* Center dot */}
      <div className="relative z-10 flex-shrink-0">
        <motion.div
          initial={{ scale: 0 }}
          animate={hasEntered ? { scale: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.2, type: 'spring', stiffness: 200 }}
          className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 ${
            hasEntered ? 'bg-gold text-midnight shadow-lg shadow-gold/30' : 'glass border border-gold/20 text-gold/40'
          }`}
        >
          <Icon size={18} />
        </motion.div>
        {/* Number badge */}
        <span className="absolute -top-2 -right-2 font-display text-xs text-gold/60 bg-midnight px-1">
          {step.number}
        </span>
      </div>

      <div className={`hidden md:flex flex-1 ${isEven ? 'pl-12' : 'justify-end pr-12'}`}>
        {!isEven && <StepCard step={step} hasEntered={hasEntered} />}
      </div>

      {/* Mobile: always show right of dot */}
      <div className="flex-1 md:hidden">
        <StepCard step={step} hasEntered={hasEntered} />
      </div>
    </motion.div>
  )
}

function StepCard({ step, hasEntered }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={hasEntered ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: 0.3 }}
      className="max-w-xs"
    >
      <p className="font-display text-6xl text-gold/8 font-light leading-none mb-2 select-none">
        {step.number}
      </p>
      <h3 className="heading-display text-2xl text-cream mb-3">{step.title}</h3>
      <p className="font-body text-sm text-cream/55 leading-relaxed">{step.description}</p>
    </motion.div>
  )
}

function OrnamentBackground() {
  return (
    <svg className="absolute right-0 top-0 h-full opacity-[0.025] w-64" viewBox="0 0 200 800" fill="none">
      <path d="M100 0 Q160 100 100 200 Q40 300 100 400 Q160 500 100 600 Q40 700 100 800" stroke="#c9a96e" strokeWidth="0.5" />
    </svg>
  )
}

function VisionIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  )
}

function DesignIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M12 20h9" />
      <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
    </svg>
  )
}

function PlanIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <polyline points="9 11 12 14 22 4" />
      <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
    </svg>
  )
}

function CelebrationIcon({ size = 24 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <path d="M12 2 L14.5 9 H22 L16 13.5 L18.5 20.5 L12 16 L5.5 20.5 L8 13.5 L2 9 H9.5 Z" />
    </svg>
  )
}
