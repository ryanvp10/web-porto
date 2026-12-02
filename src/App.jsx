import { useEffect, useRef, useState } from 'react';
import { Award, Check, Cpu, Mail } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Section from './components/Section';
import ProjectCard from './components/ProjectCard';
import {
  ABOUT,
  BUCKET_LIST,
  CERTIFICATIONS,
  NAV_LINKS,
  PROFILE,
  PROJECTS,
  SKILLS,
} from './data/content';

function useScrollSpy(ids) {
  const [activeId, setActiveId] = useState(ids[0]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);

  return activeId;
}

function useCursorGlow(ref) {
  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced || !ref.current) return undefined;

    let frame = null;
    const onMove = (event) => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        ref.current?.style.setProperty('--mx', `${event.clientX}px`);
        ref.current?.style.setProperty('--my', `${event.clientY}px`);
        frame = null;
      });
    };
    window.addEventListener('pointermove', onMove);
    return () => {
      window.removeEventListener('pointermove', onMove);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [ref]);
}

export default function App() {
  const glowRef = useRef(null);
  const activeId = useScrollSpy(NAV_LINKS.map((link) => link.id));
  useCursorGlow(glowRef);

  return (
    <div className="relative min-h-screen bg-[#0B1020] font-sans text-slate-300 antialiased">
      {/* Aurora blobs + dot grid + cursor glow + noise (decorative) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <div className="animate-aurora absolute -left-40 -top-40 h-[32rem] w-[32rem] rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="animate-aurora-slow absolute -right-40 top-1/3 h-[28rem] w-[28rem] rounded-full bg-blue-600/10 blur-3xl" />
        <div className="animate-aurora absolute -bottom-48 left-1/4 h-[26rem] w-[26rem] rounded-full bg-violet-600/[0.07] blur-3xl" />
      </div>
      <div
        ref={glowRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 hidden lg:block"
        style={{
          backgroundImage:
            'radial-gradient(rgba(148,197,255,0.07) 1px, transparent 1px)',
          backgroundSize: '26px 26px',
        }}
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(560px circle at var(--mx, 50%) var(--my, 40%), rgba(34,211,238,0.07), transparent 65%)',
          }}
        />
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.035]"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='160' height='160' filter='url(%23n)'/%3E%3C/svg%3E\")",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6 lg:px-12">
        <div className="lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <Sidebar activeId={activeId} />

          <main>
            <Section id="about" number="01" title="About">
              <div className="flex flex-col gap-8 sm:flex-row">
                <div className="group relative h-44 w-44 shrink-0">
                  <div className="absolute inset-0 translate-x-2 translate-y-2 rounded-lg border border-cyan-500/70 transition-transform duration-300 group-hover:translate-x-3 group-hover:translate-y-3" />
                  <img
                    src="/me.jpg"
                    alt={PROFILE.fullName}
                    className="relative h-full w-full rounded-lg object-cover transition-transform duration-300 group-hover:-translate-x-1 group-hover:-translate-y-1"
                  />
                </div>
                <div className="space-y-4 leading-relaxed text-slate-400">
                  {ABOUT.map((paragraph) => (
                    <p key={paragraph.slice(0, 24)}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </Section>

            <Section id="projects" number="02" title="Projects">
              <div className="space-y-2">
                {PROJECTS.map((project, index) => (
                  <ProjectCard key={project.slug} project={project} index={index} />
                ))}
              </div>
            </Section>

            <Section id="skills" number="03" title="Skills">
              <h3 className="mb-4 flex items-center gap-2 font-semibold text-slate-100">
                <Cpu size={18} className="text-cyan-400" />
                Tech Stack
              </h3>
              <ul className="flex flex-wrap gap-2">
                {SKILLS.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-lg bg-slate-800/70 px-3 py-1.5 text-sm font-medium text-slate-200 transition-colors hover:bg-cyan-400/15 hover:text-cyan-200"
                  >
                    {skill}
                  </li>
                ))}
              </ul>

              <h3 className="mb-4 mt-10 flex items-center gap-2 font-semibold text-slate-100">
                <Award size={18} className="text-cyan-400" />
                Certifications
              </h3>
              <ul className="space-y-3">
                {CERTIFICATIONS.map((cert) => (
                  <li key={cert.name}>
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-4 rounded-xl border border-slate-800 bg-slate-800/40 px-4 py-3 transition-colors hover:border-cyan-400/30 hover:bg-slate-800/70"
                    >
                      <img
                        src={cert.image}
                        alt={cert.name}
                        loading="lazy"
                        className="h-12 w-12 object-contain transition-transform duration-300 group-hover:scale-110"
                      />
                      <span className="font-medium text-slate-200 group-hover:text-cyan-200">
                        {cert.name}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </Section>

            <Section id="goals" number="04" title="Goals">
              <p className="mb-6 text-slate-400">
                A bucket list I want to achieve once in my life:
              </p>
              <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                {BUCKET_LIST.map((goal) => (
                  <li key={goal.id} className="flex items-start gap-2.5 text-sm">
                    <span
                      className={`mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded border ${
                        goal.done
                          ? 'border-cyan-400 bg-cyan-400/20 text-cyan-300'
                          : 'border-slate-700 text-transparent'
                      }`}
                    >
                      <Check size={12} strokeWidth={3} />
                    </span>
                    <span
                      className={
                        goal.done ? 'text-slate-500 line-through' : 'text-slate-300'
                      }
                    >
                      {goal.item}
                    </span>
                  </li>
                ))}
              </ul>
            </Section>

            <footer className="border-t border-slate-800/80 py-12">
              <p className="font-display text-2xl font-bold tracking-tight text-slate-100">
                Let&apos;s build something reliable.
              </p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="mt-3 inline-flex items-center gap-2 text-cyan-300 transition-colors hover:text-cyan-200"
              >
                <Mail size={17} />
                {PROFILE.email}
              </a>
              <p className="mt-8 text-sm text-slate-500">
                Built with React, Vite, Tailwind CSS, and Framer Motion. Deployed
                on Cloudflare Workers.
              </p>
            </footer>
          </main>
        </div>
      </div>
    </div>
  );
}
