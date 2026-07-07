import { motion } from 'framer-motion'
import { stats } from '../data/content'

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

const StatsCounter = () => (
  <section className="bg-ink text-cream py-16 sm:py-20">
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      className="container-x grid grid-cols-2 lg:grid-cols-4 gap-10"
    >
      {stats.map((s) => (
        <motion.div key={s.label} variants={item} className="text-center lg:text-left">
          <p className="font-display text-4xl sm:text-5xl text-gold">{s.value}</p>
          <p className="mt-2 text-xs sm:text-sm uppercase tracking-widest text-cream/70">{s.label}</p>
        </motion.div>
      ))}
    </motion.div>
  </section>
)

export default StatsCounter
