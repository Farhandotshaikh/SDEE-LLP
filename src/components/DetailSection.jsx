import { motion } from 'framer-motion'

/**
 * Bento grid detail section.
 * Rows are laid out in an asymmetric grid — a large hero tile, a couple of
 * wide tiles, and smaller square tiles — classic "bento box" composition.
 * Assumes 4-6 rows for best results; adjust the span map if your rows count
 * differs.
 */
const DetailSection = ({ id, tag, title, desc, rows, cta }) => {
  // Defines how each row's tile spans across the grid. Cycles if you have
  // more rows than entries here — tune per your actual row count.
  const spanMap = [
    'lg:col-span-4 lg:row-span-2', // 0: large hero tile
    'lg:col-span-2 lg:row-span-1', // 1: small
    'lg:col-span-2 lg:row-span-1', // 2: small
    'lg:col-span-3 lg:row-span-1', // 3: medium wide
    'lg:col-span-3 lg:row-span-1', // 4: medium wide
    'lg:col-span-6 lg:row-span-1', // 5: full-width strip
  ]

  return (
    <section id={id} className="py-24 sm:py-32 border-t border-line">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-2xl mb-16"
        >
          <span className="text-xs uppercase tracking-[0.25em] text-gold">{tag}</span>
          <h2 className="font-display text-4xl sm:text-5xl mt-4 leading-tight">{title}</h2>
          <p className="mt-5 text-muted text-base leading-relaxed">{desc}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-6 lg:auto-rows-[220px] gap-5">
          {rows.map((row, index) => {
            const span = spanMap[index % spanMap.length]
            const isHero = index === 0

            return (
              <motion.div
                key={row.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-10%' }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: (index % spanMap.length) * 0.05 }}
                className={`group relative overflow-hidden rounded-3xl border border-line bg-ink min-h-[220px] ${span}`}
              >
                <img
                  src={row.image}
                  alt={row.name}
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                <div className="relative h-full flex flex-col justify-between p-6 sm:p-8">
                  <span className="self-start text-xs uppercase tracking-[0.25em] bg-black/40 backdrop-blur-sm text-white px-3 py-1 rounded-full">
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div className="text-white">
                    <h3 className={`font-display leading-tight ${isHero ? 'text-3xl sm:text-4xl' : 'text-xl sm:text-2xl'}`}>
                      {row.name}
                    </h3>
                    <p
                      className={`mt-2 text-white/75 leading-relaxed ${
                        isHero ? 'text-sm sm:text-base max-w-md' : 'text-xs sm:text-sm line-clamp-2'
                      }`}
                    >
                      {row.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {cta && (
          <div className="mt-16">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-ink border-b border-ink pb-1 w-fit"
            >
              {cta}
            </a>
          </div>
        )}
      </div>
    </section>
  )
}

export default DetailSection