import { useInView } from 'react-intersection-observer'
import { motion } from 'framer-motion'

export default function Contact() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true })
  return (
    <section id="contact" ref={ref} className="relative py-32 overflow-hidden">
      <div className="absolute top-0 right-0 font-mono text-xs text-muted/20 p-6">05 / CONTACT</div>
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }} className="mb-16">
          <h2 className="font-display text-5xl md:text-7xl text-white leading-none">GET IN<br /><span className="text-accent">TOUCH</span></h2>
        </motion.div>
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.2 }} className="space-y-6">
            <p className="text-muted leading-relaxed">Have a website, app or digital project in mind? Get in touch with Arc Tech to discuss your requirements.</p>
            <div className="border border-border bg-surface p-6 font-mono text-sm text-muted space-y-3">
              <p><span className="text-accent">Team:</span> Arc Tech</p>
              <p><span className="text-accent">Contact:</span> Akram Mayed</p>
              <p><span className="text-accent">Location:</span> Yemen</p>
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 40 }} animate={inView ? { opacity: 1, x: 0 } : {}} transition={{ delay: 0.3 }} className="border border-border bg-surface p-8 space-y-6">
            <p className="font-display text-3xl text-white">LET'S BUILD TOGETHER</p>
            <p className="text-muted">Message our team through our official Instagram account.</p>
            <a href="https://www.instagram.com/arctech.ye/" target="_blank" rel="noopener noreferrer" className="inline-block bg-accent text-bg font-mono text-sm font-bold px-6 py-4 hover:bg-accent/90 transition-colors">Instagram · @arctech.ye →</a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
