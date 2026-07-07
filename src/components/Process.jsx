import { motion } from 'framer-motion'
import { process } from '../data/content'

const Process = () => (
  <section id="process" className="py-24 sm:py-32 border-t border-line">
    <div className="container-x">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-2xl mb-16"
      >
        <span className="text-xs uppercase tracking-[0.25em] text-gold">How it works</span>
        <h2 className="font-display text-4xl sm:text-5xl mt-4 leading-tight">
          A single process, across every service line.
        </h2>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {process.map((p, i) => (
          <motion.div
            key={p.step}
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: (i % 2) * 0.08, ease: [0.16, 1, 0.3, 1] }}
            whileHover={{ y: -6 }}
            className="relative overflow-hidden rounded-3xl min-h-[280px] flex flex-col justify-between p-8 bg-ink text-cream"
          >
            <img
              src={p.image}
              alt={p.title}
              className="absolute inset-0 h-full w-full object-cover opacity-30"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-ink/20" />
            <span className="relative z-10 font-display text-5xl text-gold">{p.step}</span>
            <div className="relative z-10">
              <h3 className="font-display text-2xl mb-2">{p.title}</h3>
              <p className="text-cream/75 text-sm leading-relaxed max-w-sm">{p.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
)

export default Process
