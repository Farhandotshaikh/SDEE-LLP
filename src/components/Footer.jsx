import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Instagram, Linkedin, Twitter } from 'lucide-react'
import { footerLinks, navLinks } from '../data/content'

const Footer = () => {
  const [subscribed, setSubscribed] = useState(false)

  return (
    <footer className="bg-ink text-cream pt-20 pb-10">
      <div className="container-x">
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr_1fr_1fr] gap-12 pb-16 border-b border-cream/10">
          <div>
            <a href="#top" className="flex items-center gap-2 font-display text-2xl mb-5">
              <img src="/SDEE-logo.png" alt="SDEE Logo" className="h-auto w-24" />
            </a>
            <p className="text-cream/65 text-sm leading-relaxed max-w-xs mb-6">
              A premium multi-service house for real estate, automobile, documentation and
              concierge needs — one relationship, every outcome.
            </p>
            <form
              onSubmit={(e) => {
                e.preventDefault()
                setSubscribed(true)
              }}
              className="flex gap-2 max-w-sm"
            >
              <input
                required
                type="email"
                placeholder="Your email"
                className="flex-1 bg-transparent border border-cream/25 rounded-full px-4 py-2.5 text-sm placeholder:text-cream/45 focus:outline-none focus:border-gold transition-colors"
              />
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.96 }}
                type="submit"
                aria-label="Subscribe to newsletter"
                className="inline-flex items-center justify-center h-10 w-10 rounded-full bg-gold text-ink shrink-0"
              >
                <ArrowUpRight size={16} />
              </motion.button>
            </form>
            {subscribed && <p className="text-xs text-gold mt-2">You're on the list — thank you.</p>}
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest text-cream/50 mb-5">Navigate</h4>
            <ul className="flex flex-col gap-3 text-sm">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="text-cream/80 hover:text-gold transition-colors">{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest text-cream/50 mb-5">Services</h4>
            <ul className="flex flex-col gap-3 text-sm">
              {footerLinks.services.map((l) => (
                <li key={l} className="text-cream/80">{l}</li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs uppercase tracking-widest text-cream/50 mb-5">Company</h4>
            <ul className="flex flex-col gap-3 text-sm">
              {footerLinks.company.map((l) => (
                <a key={l.label} href={l.href} className="text-cream/80 hover:text-gold transition-colors cursor-pointer">{l.label}</a>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs text-cream/50">
          <p>© {new Date().getFullYear()} SDEE. All rights reserved. Designed by <a href="https://recollectix.com" target="_blank" className="hover:text-gold transition-colors text-white">Recollectix Media Pvt Ltd</a></p>
          <div className="flex items-center gap-5">
            <a href="https://www.instagram.com/sdee_realty_multi_ser2026" aria-label="Instagram" target="_blank" className="hover:text-gold transition-colors"><Instagram size={16} /></a>
            <a href="https://www.linkedin.com/company/135195012" aria-label="LinkedIn" target="_blank" className="hover:text-gold transition-colors"><Linkedin size={16} /></a>
            {/* <a href="#" aria-label="Twitter" className="hover:text-gold transition-colors"><Twitter size={16} /></a> */}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
