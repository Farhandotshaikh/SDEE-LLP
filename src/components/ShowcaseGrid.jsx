import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'

const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } }
const item = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

const ShowcaseGrid = ({ eyebrow, title, subtitle, data, priceLabel = 'Price' }) => (
  <section className="py-24 sm:py-32 border-t border-line">
    <div className="container-x">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-14"
      >
        <div>
          <span className="text-xs uppercase tracking-[0.25em] text-gold">{eyebrow}</span>
          <h2 className="font-display text-4xl sm:text-5xl mt-4 leading-tight">{title}</h2>
        </div>
        <p className="max-w-sm text-muted text-sm leading-relaxed">{subtitle}</p>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        {data.map((d) => (
          <motion.div
            key={d.title}
            variants={item}
            whileHover="hover"
            className="group cursor-pointer"
          >
            <div className="relative overflow-hidden rounded-2xl h-64 mb-4">
              <motion.img
                src={d.image}
                alt={d.title}
                variants={{ hover: { scale: 1.12 } }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full object-cover"
              />
              <span className="absolute top-4 left-4 text-[11px] uppercase tracking-widest bg-cream/90 text-ink rounded-full px-3 py-1.5">
                {d.tag}
              </span>
              <motion.span
                variants={{ hover: { opacity: 1, scale: 1 } }}
                initial={{ opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.3 }}
                className="absolute bottom-4 right-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-cream text-ink"
              >
                <ArrowUpRight size={16} />
              </motion.span>
            </div>
            <h3 className="font-display text-xl group-hover:text-gold transition-colors duration-300">{d.title}</h3>
            <p className="text-muted text-sm mt-1">{d.location || d.year}</p>
            <p className="text-sm mt-2 uppercase tracking-wide">
              {priceLabel}: <span className="text-gold">{d.price}</span>
            </p>
          </motion.div>
        ))}
      </motion.div>
    </div>
  </section>
)

export default ShowcaseGrid
