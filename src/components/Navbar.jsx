import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { navLinks } from '../data/content'

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`absolute top-0 left-0 right-0 z-50 transition-all bg-cream/90 duration-500 ${scrolled ? 'bg-[#17140F] backdrop-blur-md border-b border-line py-3' : 'bg-transparent py-6'
        }`}
    >
      <nav className="container-x flex items-center justify-between">
        <a href="#top" className="flex items-center gap-2 font-display text-xl tracking-tight">
          <img src="/SDEE-logo.png" alt="SDEE Logo" className="h-auto w-20" />
        </a>

        <div className="hidden lg:flex items-center gap-9 text-[13px] uppercase tracking-wide text-cream">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="relative group py-1">
              {link.label}
              <span className="absolute left-0 -bottom-0.5 h-px w-0 bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="btn-magnetic hidden lg:inline-flex items-center gap-2 rounded-full bg-[#c5ae8c] text-ink text-[13px] uppercase tracking-wide px-5 py-3 hover:bg-gold hover:text-ink transition-colors duration-300"
        >
          Book a Consult
          <ArrowUpRight size={15} />
        </a>

        <button
          aria-label="Toggle menu"
          className="lg:hidden text-cream"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden bg-cream border-t border-line"
          >
            <div className="container-x py-6 flex flex-col gap-5 text-sm uppercase tracking-wide">
              {navLinks.map((link) => (
                <a key={link.label} href={link.href}
                  onClick={() => {
                    setTimeout(() => setOpen(false), 1500)
                  }}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => {
                  setTimeout(() => setOpen(false), 1500)
                }}
                className="inline-flex w-fit items-center gap-2 rounded-full bg-ink text-cream px-5 py-3 text-[13px]"
              >
                Book a Consult <ArrowUpRight size={15} />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}

export default Navbar
