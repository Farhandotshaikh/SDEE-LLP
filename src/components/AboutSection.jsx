import { motion } from 'framer-motion'
import { Circle } from 'lucide-react'

/**
 * AboutSection
 * Two-column "About Us" block: eyebrow label + heading + copy + supporting
 * image stacked on the left, one tall hero image on the right.
 * Drop into any page — no external data dependencies.
 */
const AboutSection = () => {
  return (
    <section className="bg-white py-20 sm:py-28" id="about">
      <div className="w-full max-w-6xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-stretch">
          {/* Left column — copy + supporting image */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col"
          >
            <div className="flex items-center gap-2 text-xs font-medium tracking-widest uppercase text-gray-500 mb-6">
              <Circle size={8} fill="currentColor" strokeWidth={0} />
              About Us
            </div>

            <h2 className="font-semibold text-4xl sm:text-5xl leading-[1.1] text-gray-900 tracking-tight">
              Everything You Need,
              <br />
              One Trusted Partner
            </h2>

            <p className="mt-5 text-gray-500 text-base leading-relaxed max-w-md">
              Founded by Mr. Sajid Rahim Dayatar and Mrs. Ashma Sajid Dayatar, our company was created to simplify complex decisions through a single, dependable service platform. Backed by a disciplined team, we deliver integrated solutions across real estate, automobiles, documentation, and concierge services with a strong commitment to professionalism, regulatory compliance, and transparent execution. Operating from our registered office at 112/896, Motilal Nagar No. 1, BEST Depot Road, Goregaon West, Mumbai – 400104, we ensure every client receives reliable guidance and seamless service from start to finish.
            </p>

            <div className="mt-8 flex-1 rounded-2xl overflow-hidden min-h-[220px]">
              <img
                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1000&q=80"
                alt="Modern architectural home exterior at dusk"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Right column — full-height hero image */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="rounded-2xl overflow-hidden min-h-[360px] lg:min-h-full"
          >
            <img
              src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=80"
              alt="Contemporary A-frame home surrounded by pine forest"
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
