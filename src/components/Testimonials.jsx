import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { testimonials } from '../data/content'

const Testimonials = () => {
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setIndex((i) => (i + 1) % testimonials.length), 6000)
    return () => clearInterval(t)
  }, [])

  const go = (dir) => setIndex((i) => (i + dir + testimonials.length) % testimonials.length)

  return (
    <section className="py-24 sm:py-32 border-t border-line bg-paper">
      <div className="container-x max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="mb-12 text-center"
        >
          <span className="text-xs uppercase tracking-[0.25em] text-gold">Client stories</span>
          <h2 className="font-display text-4xl sm:text-5xl mt-4">Said plainly, by the people we serve.</h2>
        </motion.div>

        <div className="relative min-h-[240px] flex items-center justify-center text-center">
          <Quote className="absolute -top-4 left-1/2 -translate-x-1/2 text-gold/30" size={40} />
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-2xl"
            >
              <p className="font-display text-2xl sm:text-3xl leading-snug">
                &ldquo;{testimonials[index].quote}&rdquo;
              </p>
              <p className="mt-6 text-sm uppercase tracking-widest text-muted">
                {testimonials[index].name} · {testimonials[index].role}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="flex items-center justify-center gap-6 mt-10">
          <button
            aria-label="Previous testimonial"
            onClick={() => go(-1)}
            className="h-11 w-11 rounded-full border border-line flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="flex gap-2">
            {testimonials.map((_, i) => (
              <button
                key={i}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  i === index ? 'w-6 bg-gold' : 'w-1.5 bg-line'
                }`}
              />
            ))}
          </div>
          <button
            aria-label="Next testimonial"
            onClick={() => go(1)}
            className="h-11 w-11 rounded-full border border-line flex items-center justify-center hover:border-gold hover:text-gold transition-colors"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
