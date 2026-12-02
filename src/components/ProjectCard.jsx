import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Github, Wrench } from 'lucide-react';

export default function ProjectCard({ project, index }) {
  const reduceMotion = useReducedMotion();
  const primaryUrl = project.liveUrl ?? project.repoUrl;

  return (
    <motion.article
      initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: 'easeOut' }}
      className="group relative grid gap-4 rounded-2xl border border-transparent p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-400/30 hover:bg-white/[0.04] hover:shadow-[0_12px_40px_-12px_rgba(34,211,238,0.35)] sm:grid-cols-[9rem_1fr] sm:gap-6 sm:p-5"
    >
      <div className="order-2 sm:order-1">
        {project.imageUrl ? (
          <img
            src={project.imageUrl}
            alt={`${project.title} preview`}
            loading="lazy"
            className="aspect-video w-full rounded-lg border border-slate-700/60 object-cover transition-transform duration-300 group-hover:scale-[1.03] sm:w-36"
          />
        ) : (
          <div className="flex aspect-video w-full items-center justify-center rounded-lg border border-slate-700/60 bg-slate-800/60 sm:w-36">
            <Wrench size={28} className="text-cyan-400/70" />
          </div>
        )}
      </div>

      <div className="order-1 sm:order-2">
        <p className="font-mono text-xs tracking-wider text-slate-500">
          {project.year}
        </p>
        <h3 className="mt-1 font-display text-xl font-bold tracking-tight text-slate-100">
          <a
            href={primaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors group-hover:text-cyan-300 after:absolute after:inset-0"
          >
            {project.title}
            <ArrowUpRight
              size={17}
              className="mb-1 ml-1 inline-block transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
        </h3>
        <p className="mt-1 font-medium text-slate-300">{project.outcome}</p>
        <p className="mt-2 text-sm leading-relaxed text-slate-400">
          {project.description}
        </p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="rounded-full bg-cyan-400/10 px-2.5 py-1 text-xs font-medium text-cyan-300"
            >
              {tech}
            </li>
          ))}
        </ul>

        {project.repoUrl && project.liveUrl && (
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} on GitHub`}
            className="relative z-10 mt-4 inline-flex items-center gap-1.5 text-sm text-slate-400 transition-colors hover:text-cyan-300"
          >
            <Github size={16} />
            Source
          </a>
        )}
      </div>
    </motion.article>
  );
}
