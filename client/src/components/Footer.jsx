import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="font-display text-2xl text-white">
          <img src="/arc-logo.png" alt="Arc Tech" className="w-28 h-auto" />
        </div>

        <p className="font-mono text-xs text-muted text-center">
          <span className="text-accent">Arc Tech</span> · Software & Digital Solutions
        </p>

        <p className="font-mono text-xs text-muted/40">
          {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  )
}
