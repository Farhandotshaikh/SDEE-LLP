const tags = [
  'Property Buying & Selling',
  'Interior Design',
  'Vehicle Inspection',
  'Passport & Visa Assistance',
  'Civil Contracting',
  'Concierge Services',
  'Property Consulting',
  'Vehicle Leasing',
]

const Marquee = () => {
  const loop = [...tags, ...tags]

  return (
    <div className="border-y border-line bg-ink text-cream py-4 overflow-hidden">
      <div className="marquee-track">
        {loop.map((tag, i) => (
          <div key={i} className="flex items-center shrink-0 px-6 text-sm uppercase tracking-widest">
            {tag}
            <span className="ml-6 text-gold">✦</span>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Marquee
