import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { pillars } from '../data/content'

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }
const item = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
}

const ServicesOverview = () => (
  <section className="py-24 sm:py-32">
    <div className="container-x">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-16"
      >
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-gold">What we do</span>
          <h2 className="font-display text-4xl sm:text-5xl mt-4 max-w-xl leading-tight">
            Four disciplines, <span className="italic">one</span> standard of care.
          </h2>
        </div>
        <p className="max-w-sm text-muted text-sm leading-relaxed">
          Every service line is run by specialists, but coordinated by a single relationship
          manager — so nothing falls between the cracks.
        </p>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {pillars.map((p) => (
          <motion.a
            key={p.id}
            href={`#${p.id}`}
            variants={item}
            whileHover="hover"
            className="group relative overflow-hidden rounded-3xl bg-ink text-cream min-h-[420px] flex flex-col justify-between p-8 sm:p-10"
          >
            <motion.img
              src={p.image}
              alt={p.title}
              variants={{ hover: { scale: 1.08 } }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 h-full w-full object-cover opacity-45 group-hover:opacity-55 transition-opacity duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/10" />

            <div className="relative z-10 flex items-center justify-between">
              <span className="text-xs uppercase tracking-widest text-gold">{p.tag}</span>
              <motion.span
                variants={{ hover: { rotate: 45 } }}
                transition={{ duration: 0.4 }}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/30"
              >
                <ArrowUpRight size={16} />
              </motion.span>
            </div>

            <div className="relative z-10">
              <h3 className="font-display text-3xl mb-4">{p.title}</h3>
              <p className="text-cream/75 text-sm leading-relaxed mb-6 max-w-md">{p.desc}</p>
              <ul className="flex flex-wrap gap-2">
                {p.items.slice(0, 4).map((s) => (
                  <li key={s} className="text-[11px] uppercase tracking-wide border border-cream/25 rounded-full px-3 py-1.5">
                    {s}
                  </li>
                ))}
                {p.items.length > 4 && (
                  <li className="text-[11px] uppercase tracking-wide border border-cream/25 rounded-full px-3 py-1.5">
                    +{p.items.length - 4} more
                  </li>
                )}
              </ul>
            </div>
          </motion.a>
        ))}
      </motion.div>
    </div>
  </section>
)

export default ServicesOverview
