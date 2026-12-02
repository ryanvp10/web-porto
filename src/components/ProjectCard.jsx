import { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { ArrowUpRight, Github, Wrench } from 'lucide-react';

export default function ProjectCard({ project, index }) {
  const reduceMotion = useReducedMotion();
  const primaryUrl = project.liveUrl ?? project.repoUrl;
  const cardRef = useRef(null);
  const rotateX = useSpring(useMotionValue(0), { stiffness: 250, damping: 20 });
  const rotateY = useSpring(useMotionValue(0), { stiffness: 250, damping: 20 });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  const onMove = (event) => {
    if (reduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    rotateY.set((px - 0.5) * 6);
    rotateX.set((0.5 - py) * 6);
    setGlare({ x: px * 100, y: py * 100, opacity: 1 });
  };

  const onLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    setGlare((current) => ({ ...current, opacity: 0 }));
  };

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      style={{ rotateX, rotateY, transformPerspective: 900 }}
      initial={reduceMotion ? undefined : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay: index * 0.06, ease: 'easeOut' }}
      className="group relative grid gap-4 rounded-2xl border border-transparent p-4 transition-colors duration-300 hover:border-cyan-400/30 hover:bg-white/[0.04] hover:shadow-[0_12px_40px_-12px_rgba(34,211,238,0.35)] sm:grid-cols-[9rem_1fr] sm:gap-6 sm:p-5"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-2xl transition-opacity duration-300"
        style={{
          opacity: glare.opacity,
          background: `radial-gradient(420px circle at ${glare.x}% ${glare.y}%, rgba(34,211,238,0.10), transparent 65%)`,
        }}
      />

      <div className="relative order-2 sm:order-1">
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

      <div className="relative order-1 sm:order-2">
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
