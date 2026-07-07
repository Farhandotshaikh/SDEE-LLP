import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, CheckCircle2 } from 'lucide-react'

const CTABanner = () => {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="py-24 sm:py-32 border-t border-line">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink text-cream px-6 sm:px-14 py-16 sm:py-20 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <img
            src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&q=80"
            alt="Modern residential interior"
            className="absolute inset-0 h-full w-full object-cover opacity-20"
          />
          <div className="absolute inset-0 noise-overlay" />

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10"
          >
            <span className="text-xs uppercase tracking-[0.25em] text-gold">Let's talk</span>
            <h2 className="font-display text-4xl sm:text-5xl mt-4 leading-tight">
              Tell us what you need. <span className="italic text-gold">We'll take it from there.</span>
            </h2>
            <p className="mt-6 text-cream/75 max-w-md leading-relaxed">
              Whether it's a property, a vehicle, a document that won't stop getting stuck in
              queues, or something in between — one message gets it moving.
            </p>
            <div className="mt-10 flex flex-col gap-2 text-sm text-cream/80">
              <span>hello@sdee.example</span>
              <span>+91 99306 25777</span>
              <span>Goregaon, Mumbai</span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10"
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center gap-4 py-16">
                <CheckCircle2 size={40} className="text-gold" />
                <p className="font-display text-2xl">Message received.</p>
                <p className="text-cream/70 text-sm max-w-xs">
                  A relationship manager will reach out within one business day.
                </p>
              </div>
            ) : (
              <form action="https://formsubmit.co/sdeerealtyandmultiserviceshubl@gmail.com" method="POST" className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    name="name"
                    placeholder="Full name"
                    className="bg-transparent border border-cream/25 rounded-xl px-4 py-3 text-sm placeholder:text-cream/50 focus:outline-none focus:border-gold transition-colors"
                  />
                  <input
                    required
                    type="tel"
                    name="phone"
                    placeholder="Phone number"
                    className="bg-transparent border border-cream/25 rounded-xl px-4 py-3 text-sm placeholder:text-cream/50 focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
                <input
                  required
                  type="email"
                  name="email"
                  placeholder="Email address"
                  className="bg-transparent border border-cream/25 rounded-xl px-4 py-3 text-sm placeholder:text-cream/50 focus:outline-none focus:border-gold transition-colors"
                />
                <select
                  required
                  name="service"
                  defaultValue=""
                  className="bg-transparent border border-cream/25 rounded-xl px-4 py-3 text-sm text-cream/80 focus:outline-none focus:border-gold transition-colors"
                >
                  <option value="" disabled className="text-ink">Select a service</option>
                  <option className="text-ink">Real Estate</option>
                  <option className="text-ink">Automobile</option>
                  <option className="text-ink">Documentation</option>
                  <option className="text-ink">Concierge / Allied Support</option>
                </select>
                <textarea
                  rows="4"
                  name="message"
                  placeholder="Tell us a little about what you need"
                  className="bg-transparent border border-cream/25 rounded-xl px-4 py-3 text-sm placeholder:text-cream/50 focus:outline-none focus:border-gold transition-colors resize-none"
                />
                <button
                  type="submit"
                  className="btn-magnetic inline-flex items-center justify-center gap-2 rounded-full bg-gold text-ink px-6 py-4 text-sm uppercase tracking-wide hover:bg-cream transition-colors duration-300"
                >
                  Send Message <ArrowUpRight size={16} />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default CTABanner
