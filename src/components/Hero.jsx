import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowDown, ShieldCheck } from 'lucide-react'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
}
const item = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
}

const Hero = () => {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12])

  return (
    <section id="top" ref={ref} className="relative min-h-[100svh] overflow-hidden pt-32 pb-16 flex flex-col justify-between bg-ink">
      {/* Image layer — z-0, sits at the base of this section's own stacking context */}
      <motion.div style={{ y, scale }} className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1728722104881-773da8f4b7ea?q=80&w=1332&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
          alt="Contemporary luxury residence at dusk"
          className="h-full w-full object-cover"
          loading="eager"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/55 via-ink/25 to-cream" />
        <div className="absolute inset-0 noise-overlay" />
      </motion.div>

      {/* Content layer — explicitly raised above the image layer */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 container-x text-cream"
      >
        <motion.div variants={item} className="flex items-center gap-2 text-[13px] uppercase tracking-[0.2em] mb-8">
          <ShieldCheck size={16} className="text-gold" />
          Real Estate · Automobile · Documentation · Concierge
        </motion.div>

        <motion.h1
          variants={item}
          className="font-display font-normal leading-[0.95] text-[13vw] sm:text-[9vw] lg:text-[6.4vw] max-w-5xl"
        >
          One address for
          <br />
          <span className="italic text-gold"></span>every significant
          <br />
          decision you make.
        </motion.h1>

        <motion.p variants={item} className="mt-8 max-w-xl text-cream/85 text-base sm:text-lg leading-relaxed">
          One-Stop Realty, Auto & Documentation Hub — Properties, Vehicles, Paperwork & Concierge Services, All Under One Roof.
        </motion.p>

        <motion.div variants={item} className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#contact"
            className="btn-magnetic inline-flex items-center gap-2 rounded-full bg-gold text-ink px-7 py-4 text-sm uppercase tracking-wide hover:bg-cream transition-colors duration-300"
          >
            Start a Conversation
          </a>
          <a
            href="#real-estate"
            className="inline-flex items-center gap-2 rounded-full border border-cream/40 px-7 py-4 text-sm uppercase tracking-wide hover:border-gold hover:text-gold transition-colors duration-300"
          >
            Explore Services
          </a>
        </motion.div>
      </motion.div>

      <motion.div
        variants={item}
        initial="hidden"
        animate="show"
        className="relative z-10 container-x mt-16 flex items-center justify-between text-cream/80"
      >
        <div className="flex items-center gap-2 text-xs uppercase tracking-widest">
          <ArrowDown size={14} className="animate-bounce" />
          Scroll to explore
        </div>
        <div className="hidden sm:flex items-center gap-10 text-xs uppercase tracking-widest">
          <span>1,200+ transactions</span>
          <span>4 service lines</span>
          <span>18 years combined</span>
        </div>
      </motion.div>
    </section>
  )
}

export default Hero
