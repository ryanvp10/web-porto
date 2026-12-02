import { motion, useReducedMotion } from 'framer-motion';

export default function Section({ id, title, children }) {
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
      <h2 className="mb-8 flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em] text-slate-100">
        {title}
        <span className="h-px flex-1 bg-slate-800" />
      </h2>
      {children}
    </motion.section>
  );
}
