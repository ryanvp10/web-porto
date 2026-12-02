import { motion, useReducedMotion } from 'framer-motion';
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
          className="mt-6 text-4xl font-bold tracking-tight text-slate-100 sm:text-5xl"
        >
          {PROFILE.name}
        </motion.h1>

        <motion.p
          variants={reduceMotion ? undefined : item}
          className="mt-3 text-lg font-medium text-cyan-300"
        >
          {PROFILE.role}
        </motion.p>

        <motion.p
          variants={reduceMotion ? undefined : item}
          className="mt-4 max-w-sm leading-relaxed text-slate-400"
        >
          {PROFILE.pitch}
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
            {NAV_LINKS.map((link) => {
              const active = activeId === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className="group flex items-center gap-4 py-1"
                  >
                    <span
                      className={`h-px transition-all duration-300 ${
                        active
                          ? 'w-16 bg-cyan-300'
                          : 'w-8 bg-slate-600 group-hover:w-12 group-hover:bg-slate-300'
                      }`}
                    />
                    <span
                      className={`text-xs font-bold uppercase tracking-[0.2em] transition-colors duration-300 ${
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
        <a
          href={PROFILE.resumeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-5 py-2.5 text-sm font-semibold text-slate-900 transition-colors hover:bg-cyan-200"
        >
          Download Resume
          <ArrowUpRight
            size={16}
            className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </a>
        <ul className="flex items-center gap-4">
          {SOCIALS.map(({ label, icon: Icon, url }) => (
            <li key={label}>
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="block text-slate-400 transition-all duration-200 hover:-translate-y-0.5 hover:text-cyan-300"
              >
                <Icon size={21} />
              </a>
            </li>
          ))}
        </ul>
      </motion.div>
    </header>
  );
}
