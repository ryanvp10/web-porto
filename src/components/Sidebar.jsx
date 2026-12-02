import { useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { NAV_LINKS, PROFILE, SOCIALS } from '../data/content';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

function Magnetic({ children, strength = 0.35 }) {
  const reduceMotion = useReducedMotion();
  const ref = useRef(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 200, damping: 15, mass: 0.2 });
  const springY = useSpring(y, { stiffness: 200, damping: 15, mass: 0.2 });

  const onMove = (event) => {
    if (reduceMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    x.set((event.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((event.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const onLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ x: springX, y: springY }}
      className="inline-block"
    >
      {children}
    </motion.div>
  );
}

function RotatingRole() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return undefined;
    const timer = setInterval(
      () => setIndex((current) => (current + 1) % PROFILE.roles.length),
      2800,
    );
    return () => clearInterval(timer);
  }, [reduceMotion]);

  if (reduceMotion) {
    return <span className="text-cyan-300">{PROFILE.role}</span>;
  }

  return (
    <span className="relative block h-7 overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.span
          key={PROFILE.roles[index]}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          className="animate-gradient absolute inset-0 bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent"
        >
          {PROFILE.roles[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export default function Sidebar({ activeId }) {
  const reduceMotion = useReducedMotion();

  return (
    <header className="flex flex-col justify-between py-14 lg:sticky lg:top-0 lg:h-screen lg:py-24">
      <motion.div
        variants={reduceMotion ? undefined : container}
        initial="hidden"
        animate="show"
      >
        <motion.div variants={reduceMotion ? undefined : item}>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 px-3 py-1 text-xs font-medium text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {PROFILE.availability}
          </span>
        </motion.div>

        <motion.h1
          variants={reduceMotion ? undefined : item}
          className="mt-6 font-display text-5xl font-bold tracking-tight text-slate-100 sm:text-6xl"
        >
          {PROFILE.name}
          <span className="text-cyan-400">.</span>
        </motion.h1>

        <motion.div
          variants={reduceMotion ? undefined : item}
          className="mt-3 text-lg font-medium"
        >
          <RotatingRole />
        </motion.div>

        <motion.p
          variants={reduceMotion ? undefined : item}
          className="mt-4 max-w-sm leading-relaxed text-slate-400"
        >
          I build AI-powered web apps with{' '}
          <span className="font-medium text-slate-200">React</span>,{' '}
          <span className="font-medium text-slate-200">Node.js</span>, and{' '}
          <span className="font-medium text-slate-200">RAG pipelines</span> —
          after five years keeping high-volume production lines running.
        </motion.p>

        <motion.p
          variants={reduceMotion ? undefined : item}
          className="mt-4 flex items-center gap-1.5 text-sm text-slate-500"
        >
          <MapPin size={15} className="text-cyan-400" />
          {PROFILE.location} · {PROFILE.timezone}
        </motion.p>

        <motion.nav
          variants={reduceMotion ? undefined : item}
          className="mt-14 hidden lg:block"
          aria-label="Sections"
        >
          <ul className="space-y-4">
            {NAV_LINKS.map((link, index) => {
              const active = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="group flex items-center gap-4 py-1"
                  >
                    <span
                      className={`font-mono text-xs transition-colors duration-300 ${
                        active ? 'text-cyan-300' : 'text-slate-600 group-hover:text-slate-400'
                      }`}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      className={`h-px transition-all duration-300 ${
                        active
                          ? 'w-16 bg-cyan-300'
                          : 'w-8 bg-slate-600 group-hover:w-12 group-hover:bg-slate-300'
                      }`}
                    />
                    <span
                      className={`text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 group-hover:translate-x-1 ${
                        active
                          ? 'text-slate-100'
                          : 'text-slate-500 group-hover:text-slate-200'
                      }`}
                    >
                      {link.label}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </motion.nav>
      </motion.div>

      <motion.div
        initial={reduceMotion ? undefined : { opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.45, ease: 'easeOut' }}
        className="mt-12 flex flex-wrap items-center gap-5 lg:mt-0"
      >
        <Magnetic strength={0.25}>
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-5 py-2.5 text-sm font-semibold text-slate-950 transition-shadow duration-300 hover:shadow-[0_0_24px_rgba(34,211,238,0.45)]"
          >
            Download Resume
            <ArrowUpRight
              size={16}
              className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </Magnetic>
        <ul className="flex items-center gap-4">
          {SOCIALS.map(({ label, icon: Icon, url }) => (
            <li key={label}>
              <Magnetic strength={0.45}>
                <a
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="block p-1 text-slate-400 transition-colors duration-200 hover:text-cyan-300"
                >
                  <Icon size={21} />
                </a>
              </Magnetic>
            </li>
          ))}
        </ul>
      </motion.div>
    </header>
  );
}
