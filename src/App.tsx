import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  EDUCATION,
  EXPERIENCES,
  FOCUS_NODES,
  HIGHLIGHTS,
  PROFILE,
  PROJECTS,
  RESUME_PDF_URL,
  SKILL_CATEGORIES,
  type ProjectItem,
} from './data/resumeData';
import { ShubexDiagram, SystemExplorer, TripMateDiagram } from './components/ArchitectureVisuals';
import { ProjectModal, ResumeModal } from './components/Modals';

type ViewKey = 'home' | 'projects' | 'experience' | 'skills' | 'education' | 'contact';

const NAV_ITEMS: { key: ViewKey; label: string }[] = [
  { key: 'home', label: 'Home' },
  { key: 'projects', label: 'Projects' },
  { key: 'experience', label: 'Experience' },
  { key: 'skills', label: 'Skills' },
  { key: 'education', label: 'Education' },
  { key: 'contact', label: 'Contact' },
];

function getViewFromHash(): ViewKey {
  if (typeof window === 'undefined') return 'home';
  const raw = window.location.hash.replace('#', '').toLowerCase();
  if (
    raw === 'projects' ||
    raw === 'experience' ||
    raw === 'skills' ||
    raw === 'education' ||
    raw === 'contact'
  ) {
    return raw;
  }
  return 'home';
}

export default function App() {
  const [activeView, setActiveView] = useState<ViewKey>(getViewFromHash);
  const [activeFocusId, setActiveFocusId] = useState<string>(FOCUS_NODES[0].id);
  const [activeExpId, setActiveExpId] = useState<string>(EXPERIENCES[0].id);
  const [skillFilter, setSkillFilter] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);

  const [senderName, setSenderName] = useState<string>('');
  const [senderEmail, setSenderEmail] = useState<string>('');
  const [messageText, setMessageText] = useState<string>('');
  const [formNotice, setFormNotice] = useState<string>('');

  useEffect(() => {
    const handleHashChange = () => {
      setActiveView(getViewFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (view: ViewKey) => {
    setActiveView(view);
    setMobileMenuOpen(false);
    const nextHash = view === 'home' ? '#home' : `#${view}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const filteredSkills =
    skillFilter === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((category) => category.id === skillFilter);

  const selectedExperience =
    EXPERIENCES.find((exp) => exp.id === activeExpId) ?? EXPERIENCES[0];

  const handleCopy = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 1800);
    }
  };

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const cleanName = senderName.trim();
    const cleanEmail = senderEmail.trim();
    const cleanMessage = messageText.trim();

    if (!cleanName || !cleanEmail || !cleanMessage) {
      setFormNotice('Please complete your name, email address, and message before sending.');
      return;
    }

    const subject = encodeURIComponent(`Portfolio Inquiry from ${cleanName}`);
    const body = encodeURIComponent(
      `Hi Shubham,\n\n${cleanMessage}\n\nBest regards,\n${cleanName}\n${cleanEmail}`
    );

    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setFormNotice('Your email app should open with this draft ready to send to Shubham.');
  };

  return (
    <div className="obsidian-backdrop flex min-h-screen flex-col text-[var(--ink-primary)]">
      {/* Top Bar — clean 3-zone contract */}
      <header className="sticky top-0 z-40 border-b border-[var(--border-hairline)] bg-[#090e1a]/88 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
          {/* Zone 1: Brand wordmark */}
          <button
            type="button"
            onClick={() => navigateTo('home')}
            className="cursor-pointer font-display text-lg font-bold tracking-tight text-white transition-colors hover:text-[var(--accent-soft)] whitespace-nowrap shrink-0"
          >
            {PROFILE.name}
          </button>

          {/* Zone 2: Concise single-line SPA navigation links */}
          <nav
            className="hidden items-center gap-6 text-sm font-medium md:flex"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeView === item.key;
              return (
                <button
                  key={item.key}
                  type="button"
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => navigateTo(item.key)}
                  className={`nav-tab cursor-pointer transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'font-semibold text-white'
                      : 'text-[var(--ink-muted)] hover:text-white'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action + mobile menu toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setResumeOpen(true)}
              className="cursor-pointer rounded-lg bg-[var(--accent-blue)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-blue-hover)] whitespace-nowrap shrink-0"
            >
              Resume
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-white md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Menu className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav
            className="border-t border-[var(--border-hairline)] bg-[var(--bg-surface)] px-6 py-3 md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col divide-y divide-[var(--border-hairline)]">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.key}
                  type="button"
                  onClick={() => navigateTo(item.key)}
                  aria-current={activeView === item.key ? 'page' : undefined}
                  className={`py-3 text-left text-sm ${
                    activeView === item.key
                      ? 'font-semibold text-[var(--accent-soft)]'
                      : 'font-medium text-[var(--ink-secondary)]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </nav>
        )}
      </header>

      {/* Main SPA Viewport — single focused screen per route */}
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-6 py-10 lg:px-8 lg:py-12">
        {activeView === 'home' && (
          <section key="home" className="view-panel flex flex-col justify-center">
            <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
              {/* Left column — breathes directly on the obsidian canvas */}
              <div className="flex flex-col justify-center lg:col-span-6">
                <p className="text-sm font-medium tracking-wide text-[var(--accent-soft)]">
                  {PROFILE.roleLine}
                </p>

                <h1 className="mt-4 font-display text-[clamp(2.45rem,4.5vw,3.75rem)] font-bold leading-[1.06] tracking-tight text-white text-balance">
                  {PROFILE.headline}
                </h1>

                <p className="mt-6 max-w-[58ch] text-[15.5px] leading-[1.72] text-[var(--ink-secondary)]">
                  {PROFILE.objective}
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => navigateTo('projects')}
                    className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-lg bg-[var(--accent-blue)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-blue-hover)] whitespace-nowrap shrink-0"
                  >
                    <span>Explore Projects</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateTo('experience')}
                    className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-transparent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[var(--bg-elevated)] whitespace-nowrap shrink-0"
                  >
                    <span>Experience</span>
                  </button>
                  <a
                    href={RESUME_PDF_URL}
                    download="Shubham_Kumar_Resume.pdf"
                    className="inline-flex min-h-[46px] items-center gap-2 px-3 py-2.5 text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-white whitespace-nowrap shrink-0"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>Download CV</span>
                  </a>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-[var(--border-hairline)] pt-6 text-sm text-[var(--ink-muted)]">
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-white whitespace-nowrap"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition-colors hover:text-white whitespace-nowrap"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => navigateTo('contact')}
                    className="inline-flex cursor-pointer items-center gap-2 transition-colors hover:text-white whitespace-nowrap"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Contact</span>
                  </button>
                  <a
                    href={PROFILE.phoneHref}
                    className="inline-flex items-center gap-2 font-mono-tech text-xs transition-colors hover:text-white whitespace-nowrap"
                  >
                    <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{PROFILE.phone}</span>
                  </a>
                </div>
              </div>

              {/* Right column — interactive dark focus panel */}
              <div className="lg:col-span-6">
                <SystemExplorer
                  nodes={FOCUS_NODES}
                  activeId={activeFocusId}
                  onSelect={setActiveFocusId}
                />
              </div>
            </div>

            {/* Clean hairline 4-column Highlights strip directly on canvas */}
            <div className="mt-10 grid grid-cols-1 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4">
              {HIGHLIGHTS.map((item, idx) => (
                <div
                  key={item.label}
                  className={`py-6 sm:px-6 ${idx === 0 ? 'sm:pl-0' : ''} ${
                    idx === 3 ? 'lg:pr-0' : ''
                  } ${idx > 0 ? 'lg:border-l lg:border-[var(--border-hairline)]' : ''} ${
                    idx === 1 || idx === 3 ? 'sm:border-l sm:border-[var(--border-hairline)]' : ''
                  }`}
                >
                  <div className="font-display text-3xl font-bold tracking-tight text-white tabular-nums">
                    {item.value}
                  </div>
                  <div className="mt-1 text-sm font-semibold text-[var(--ink-primary)]">
                    {item.label}
                  </div>
                  <div className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                    {item.detail}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeView === 'projects' && (
          <section key="projects" className="view-panel">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
              <div>
                <button
                  type="button"
                  onClick={() => navigateTo('home')}
                  className="mb-2 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--accent-soft)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to Home</span>
                </button>
                <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Featured AI &amp; Software Projects
                </h1>
              </div>
              <p className="max-w-md text-sm text-[var(--ink-secondary)]">
                Agentic AI systems integrating live APIs, RAG retrieval, and automated cloud deployment.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {PROJECTS.map((project) => (
                <article
                  key={project.id}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 p-6 backdrop-blur-sm"
                >
                  <div>
                    <div className="mb-5">
                      {project.id === 'tripmate' ? <TripMateDiagram /> : <ShubexDiagram />}
                    </div>

                    <p className="text-xs font-medium text-[var(--ink-muted)]">
                      {project.category} <span aria-hidden="true">·</span>{' '}
                      <span className="font-mono-tech">{project.period}</span>
                    </p>

                    <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight text-white">
                      {project.title}
                    </h2>

                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[var(--border-hairline)] pt-4">
                    <p className="font-mono-tech text-xs leading-relaxed text-[var(--ink-muted)]">
                      {project.stack.join(' · ')}
                    </p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="cursor-pointer rounded-lg bg-[var(--accent-blue)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-blue-hover)] whitespace-nowrap shrink-0"
                      >
                        View Architecture
                      </button>
                      <a
                        href={project.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-[var(--ink-primary)] transition-colors hover:bg-[var(--bg-elevated)] whitespace-nowrap shrink-0"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Source Code</span>
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {activeView === 'experience' && (
          <section key="experience" className="view-panel">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
              <div>
                <button
                  type="button"
                  onClick={() => navigateTo('home')}
                  className="mb-2 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--accent-soft)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to Home</span>
                </button>
                <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Internship Experience
                </h1>
              </div>
              <p className="max-w-md text-sm text-[var(--ink-secondary)]">
                Select any role on the left to inspect responsibilities and contributions.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div
                className="flex flex-col gap-3 lg:col-span-5"
                role="tablist"
                aria-label="Internship positions"
              >
                {EXPERIENCES.map((exp, index) => {
                  const isActive = exp.id === selectedExperience.id;
                  return (
                    <button
                      key={exp.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveExpId(exp.id)}
                      className={`cursor-pointer rounded-2xl border p-5 text-left transition-colors duration-150 ${
                        isActive
                          ? 'border-[var(--accent-blue)] bg-[#142340]'
                          : 'border-[var(--border-hairline)] bg-[var(--bg-surface)]/75 hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface)]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono-tech text-xs text-[var(--ink-muted)]">
                          0{index + 1} · {exp.period}
                        </span>
                        {isActive && (
                          <span className="text-xs font-semibold text-[var(--accent-soft)]">
                            Active
                          </span>
                        )}
                      </div>
                      <div className="mt-2 font-display text-lg font-bold leading-snug text-white">
                        {exp.company}
                      </div>
                      <div className="mt-1 text-sm text-[var(--ink-secondary)]">{exp.role}</div>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 p-7 backdrop-blur-sm sm:p-9 lg:col-span-7">
                <div>
                  <p className="font-mono-tech text-xs font-medium text-[var(--ink-muted)]">
                    {selectedExperience.period} <span aria-hidden="true">·</span>{' '}
                    {selectedExperience.location}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {selectedExperience.company}
                  </h2>
                  <p className="mt-1.5 text-base font-medium text-[var(--accent-soft)]">
                    {selectedExperience.role}
                  </p>

                  <div className="mt-6 border-t border-[var(--border-hairline)] pt-6">
                    <h3 className="text-sm font-semibold text-white">Key Contributions</h3>
                    <ul className="mt-4 space-y-3.5 text-[15px] leading-[1.7] text-[var(--ink-secondary)]">
                      {selectedExperience.highlights.map((bullet) => (
                        <li key={bullet} className="flex gap-3">
                          <span
                            className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent-blue)]"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-5">
                  <button
                    type="button"
                    onClick={() => navigateTo('projects')}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[var(--accent-soft)] hover:text-white"
                  >
                    <span>See related AI projects</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setResumeOpen(true)}
                    className="cursor-pointer rounded-lg border border-[var(--border-strong)] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[var(--bg-elevated)]"
                  >
                    View Full Resume
                  </button>
                </div>
              </div>
            </div>
          </section>
        )}

        {activeView === 'skills' && (
          <section key="skills" className="view-panel">
            <div className="mb-7 flex flex-col justify-between gap-4 border-b border-[var(--border-hairline)] pb-5 lg:flex-row lg:items-end">
              <div>
                <button
                  type="button"
                  onClick={() => navigateTo('home')}
                  className="mb-2 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--accent-soft)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to Home</span>
                </button>
                <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Skills &amp; Core Foundations
                </h1>
              </div>

              <div
                className="flex flex-wrap items-center gap-1 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 p-1"
                role="tablist"
                aria-label="Filter technical skills by category"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={skillFilter === 'all'}
                  onClick={() => setSkillFilter('all')}
                  className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    skillFilter === 'all'
                      ? 'bg-[var(--accent-blue)] text-white'
                      : 'text-[var(--ink-muted)] hover:text-white'
                  }`}
                >
                  All
                </button>
                {SKILL_CATEGORIES.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={skillFilter === category.id}
                    onClick={() => setSkillFilter(category.id)}
                    className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      skillFilter === category.id
                        ? 'bg-[var(--accent-blue)] text-white'
                        : 'text-[var(--ink-muted)] hover:text-white'
                    }`}
                  >
                    {category.label}
                  </button>
                ))}
              </div>
            </div>

            <div
              className={`grid grid-cols-1 gap-5 ${
                filteredSkills.length === 1
                  ? 'max-w-3xl md:grid-cols-1'
                  : 'md:grid-cols-2 lg:grid-cols-3'
              }`}
            >
              {filteredSkills.map((category) => (
                <div
                  key={category.id}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 p-6 backdrop-blur-sm"
                >
                  <div>
                    <span className="font-mono-tech text-xs text-[var(--accent-soft)]">
                      0{SKILL_CATEGORIES.findIndex((c) => c.id === category.id) + 1}
                    </span>
                    <h2 className="mt-2 font-display text-lg font-bold text-white">
                      {category.title}
                    </h2>
                    <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-muted)]">
                      {category.description}
                    </p>
                  </div>
                  <p className="mt-5 border-t border-[var(--border-hairline)] pt-4 text-sm font-medium leading-[1.8] text-[var(--ink-secondary)]">
                    {category.items.join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeView === 'education' && (
          <section key="education" className="view-panel">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
              <div>
                <button
                  type="button"
                  onClick={() => navigateTo('home')}
                  className="mb-2 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--accent-soft)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to Home</span>
                </button>
                <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Education &amp; Certifications
                </h1>
              </div>
              <p className="max-w-md text-sm text-[var(--ink-secondary)]">
                Academic foundation in Computer Science paired with verified AI/ML and Java credentials.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 p-7 backdrop-blur-sm lg:col-span-7">
                <h2 className="font-display text-xl font-bold text-white">Academic Background</h2>
                <div className="mt-5 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
                  {EDUCATION.map((edu) => (
                    <div
                      key={`${edu.institution}-${edu.degree}`}
                      className="flex flex-col justify-between gap-2 py-5 sm:flex-row sm:items-baseline"
                    >
                      <div>
                        <h3 className="text-base font-semibold text-white">{edu.institution}</h3>
                        <p className="mt-1 text-sm text-[var(--ink-secondary)]">{edu.degree}</p>
                      </div>
                      <span className="font-mono-tech text-xs text-[var(--ink-muted)] whitespace-nowrap shrink-0">
                        {edu.period}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 p-7 backdrop-blur-sm lg:col-span-5">
                <h2 className="font-display text-xl font-bold text-white">
                  Certifications &amp; Achievements
                </h2>
                <div className="mt-5 divide-y divide-[var(--border-hairline)] border-t border-[var(--border-hairline)]">
                  {CERTIFICATIONS.map((cert) => (
                    <div key={cert.title} className="py-4">
                      <h3 className="text-sm font-semibold text-white">{cert.title}</h3>
                      <p className="mt-1 text-xs text-[var(--ink-secondary)]">
                        {cert.issuer}
                        {cert.note ? (
                          <>
                            {' '}
                            <span aria-hidden="true">·</span>{' '}
                            <span className="font-semibold text-[var(--accent-soft)] tabular-nums">
                              {cert.note}
                            </span>
                          </>
                        ) : null}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {activeView === 'contact' && (
          <section key="contact" className="view-panel">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border-hairline)] pb-5">
              <div>
                <button
                  type="button"
                  onClick={() => navigateTo('home')}
                  className="mb-2 inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)] transition-colors hover:text-[var(--accent-soft)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Back to Home</span>
                </button>
                <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                  Get in Touch
                </h1>
              </div>
              <p className="max-w-md text-sm text-[var(--ink-secondary)]">
                Open to software engineering, AI/ML developer, and backend opportunities.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
              <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 p-7 backdrop-blur-sm lg:col-span-5">
                <div>
                  <h2 className="font-display text-2xl font-bold tracking-tight text-white text-balance">
                    Let’s build something intelligent together.
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    Copy any contact detail directly or connect via LinkedIn and GitHub.
                  </p>

                  <div className="mt-6 divide-y divide-[var(--border-hairline)] border-y border-[var(--border-hairline)]">
                    <div className="flex items-center justify-between gap-4 py-4">
                      <div className="min-w-0">
                        <div className="text-xs text-[var(--ink-muted)]">Email</div>
                        <a
                          href={PROFILE.emailHref}
                          className="mt-0.5 block truncate text-sm font-medium text-white hover:text-[var(--accent-soft)]"
                        >
                          {PROFILE.email}
                        </a>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(PROFILE.email, 'email')}
                        aria-label="Copy email address"
                        className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-strong)] px-3 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-white whitespace-nowrap shrink-0"
                      >
                        {copiedField === 'email' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[var(--accent-soft)]" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>

                    <div className="flex items-center justify-between gap-4 py-4">
                      <div>
                        <div className="text-xs text-[var(--ink-muted)]">Phone</div>
                        <a
                          href={PROFILE.phoneHref}
                          className="mt-0.5 block font-mono-tech text-sm font-medium text-white hover:text-[var(--accent-soft)]"
                        >
                          {PROFILE.phone}
                        </a>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopy(PROFILE.phone, 'phone')}
                        aria-label="Copy phone number"
                        className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border-strong)] px-3 text-xs font-medium text-[var(--ink-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-white whitespace-nowrap shrink-0"
                      >
                        {copiedField === 'phone' ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[var(--accent-soft)]" aria-hidden="true" />
                            <span>Copied</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Copy</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-5 text-sm font-medium">
                  <a
                    href={PROFILE.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-white hover:text-[var(--accent-soft)]"
                  >
                    <Linkedin className="h-4 w-4" aria-hidden="true" />
                    <span>LinkedIn</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={PROFILE.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-white hover:text-[var(--accent-soft)]"
                  >
                    <Github className="h-4 w-4" aria-hidden="true" />
                    <span>GitHub</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7">
                <form
                  onSubmit={handleContactSubmit}
                  className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/85 p-7 backdrop-blur-sm sm:p-8"
                  noValidate
                >
                  <h2 className="font-display text-xl font-bold text-white">Send a Message</h2>
                  <p className="mt-1 text-sm text-[var(--ink-muted)]">
                    Opens your default email app with a ready-to-send draft to {PROFILE.email}.
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[var(--ink-secondary)]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={senderName}
                        onChange={(event) => {
                          setSenderName(event.target.value);
                          if (formNotice) setFormNotice('');
                        }}
                        placeholder="Recruiter or Hiring Manager"
                        className="mt-2 w-full rounded-lg border border-[var(--border-strong)] bg-[#080d18] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[var(--accent-blue)]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[var(--ink-secondary)]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={senderEmail}
                        onChange={(event) => {
                          setSenderEmail(event.target.value);
                          if (formNotice) setFormNotice('');
                        }}
                        placeholder="you@company.com"
                        className="mt-2 w-full rounded-lg border border-[var(--border-strong)] bg-[#080d18] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[var(--accent-blue)]"
                      />
                    </div>
                  </div>

                  <div className="mt-5">
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[var(--ink-secondary)]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={messageText}
                      onChange={(event) => {
                        setMessageText(event.target.value);
                        if (formNotice) setFormNotice('');
                      }}
                      placeholder="Share a role, project idea, or opportunity..."
                      className="mt-2 w-full resize-y rounded-lg border border-[var(--border-strong)] bg-[#080d18] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[var(--accent-blue)]"
                    />
                  </div>

                  {formNotice && (
                    <p className="mt-4 text-xs font-medium text-[var(--accent-soft)]" role="status">
                      {formNotice}
                    </p>
                  )}

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[var(--accent-blue)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-blue-hover)] whitespace-nowrap shrink-0"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Compose Email</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setResumeOpen(true)}
                      className="cursor-pointer text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-white whitespace-nowrap"
                    >
                      Preview Resume
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Minimal Footer */}
      <footer className="border-t border-[var(--border-hairline)] bg-[#090e1a]/75 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-6 py-4 text-xs text-[var(--ink-muted)] sm:flex-row sm:items-center lg:px-8">
          <p>© 2026 {PROFILE.name} · Built with HTML, CSS, JavaScript, and React</p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white whitespace-nowrap"
            >
              GitHub
            </a>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white whitespace-nowrap"
            >
              LinkedIn
            </a>
            <a
              href={RESUME_PDF_URL}
              download="Shubham_Kumar_Resume.pdf"
              className="transition-colors hover:text-white whitespace-nowrap"
            >
              Resume PDF
            </a>
          </div>
        </div>
      </footer>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}
