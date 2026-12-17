import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'

const services = [
  { title: 'Web Development', category: 'Websites & Platforms', description: 'Responsive websites and web applications for businesses, stores and digital services.', tech: ['React', 'Next.js', 'Responsive UI'] },
  { title: 'Mobile Apps', category: 'Mobile Solutions', description: 'Cross-platform mobile applications designed around your business requirements.', tech: ['Flutter', 'Android', 'iOS'] },
  { title: 'UI/UX Design', category: 'Product Design', description: 'Clear, modern interfaces designed around the needs of people who use your product.', tech: ['Figma', 'Wireframes', 'Prototypes'] },
  { title: 'Automation', category: 'Digital Workflows', description: 'Custom tools and integrations to simplify repetitive business tasks and content workflows.', tech: ['APIs', 'Automation', 'AI'] },
]

export default function Projects() {
  const { ref, inView } = useInView({ threshold: 0.05, triggerOnce: true })
  return (
    <section id="projects" ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute top-0 right-0 font-mono text-xs text-muted/20 p-6">04 / SERVICES</div>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="mb-16">
          <h2 className="font-display text-5xl md:text-7xl text-white leading-none">OUR<br /><span className="text-accent">SERVICES</span></h2>
        </motion.div>
        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, i) => (
            <motion.article key={service.title} initial={{ opacity: 0, y: 40 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ delay: i * 0.1, duration: 0.6 }} className="group border border-border bg-surface hover:border-accent/40 transition-all duration-500 overflow-hidden card-hover">
              <div className="h-px w-full bg-gradient-to-r from-accent to-transparent" />
              <div className="p-8">
                <p className="font-mono text-xs text-accent uppercase mb-2">{service.category}</p>
                <h3 className="font-display text-3xl text-white tracking-wider group-hover:text-accent transition-colors">{service.title}</h3>
                <p className="text-muted text-sm leading-relaxed my-6">{service.description}</p>
                <div className="flex flex-wrap gap-2">{service.tech.map(t => <span key={t} className="font-mono text-xs text-muted border border-border px-2 py-1">{t}</span>)}</div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
