import { motion, useReducedMotion } from 'framer-motion';

export default function Section({ id, number, title, children }) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.section
      id={id}
      className="scroll-mt-16 py-14 first:pt-0 lg:py-20 lg:first:pt-24"
      initial={reduceMotion ? undefined : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55, ease: 'easeOut' }}
    >
      <h2 className="mb-8 flex items-center gap-3">
        <span className="font-mono text-sm text-cyan-400">{number}.</span>
        <span className="font-display text-2xl font-bold tracking-tight text-slate-100">
          {title}
        </span>
        <motion.span
          initial={reduceMotion ? undefined : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2, ease: 'easeOut' }}
          className="h-px flex-1 origin-left bg-gradient-to-r from-cyan-500/60 via-slate-700 to-transparent"
        />
      </h2>
      {children}
    </motion.section>
  );
}
