import React, { useState, useEffect } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  Award,
  Code,
  ArrowUpRight,
  Sparkles,
  FileText,
  Download
} from 'lucide-react';

export default function App() {
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [activeSection, setActiveSection] = useState('about');

  // Mouse spotlight position listener
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Intersection Observer & scroll listener for scroll spying nav items
  useEffect(() => {
    const handleScroll = () => {
      const isAtBottom = window.innerHeight + Math.round(window.scrollY) >= document.documentElement.scrollHeight - 50;
      if (isAtBottom) {
        setActiveSection('skills');
      }
    };

    const sections = document.querySelectorAll('section[id]');

    const observer = new IntersectionObserver(
      (entries) => {
        const isAtBottom = window.innerHeight + Math.round(window.scrollY) >= document.documentElement.scrollHeight - 50;
        if (isAtBottom) {
          setActiveSection('skills');
          return;
        }

        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-20% 0px -35% 0px',
        threshold: 0.1,
      }
    );

    sections.forEach((section) => observer.observe(section));
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      sections.forEach((section) => observer.unobserve(section));
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const navItems = [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects & Awards' },
    { id: 'skills', label: 'Skills' },
  ];

  return (
    <div className="relative min-h-screen bg-slate-900 text-slate-400 font-sans antialiased selection:bg-teal-300 selection:text-teal-900">

      {/* Radial Cursor Spotlight Glow */}
      <div
        className="pointer-events-none fixed inset-0 z-30 transition-opacity duration-300 hidden lg:block"
        style={{
          background: `radial-gradient(600px circle at ${cursorPos.x}px ${cursorPos.y}px, rgba(29, 78, 216, 0.15), transparent 80%)`,
        }}
      />

      <div className="mx-auto min-h-screen max-w-screen-xl px-6 py-12 md:px-12 md:py-20 lg:px-12 lg:py-0 fade-in">
        <div className="lg:flex lg:justify-between lg:gap-14">

          {/* ========================================================= */}
          {/* LEFT SIDEBAR (STICKY ON DESKTOP)                           */}
          {/* ========================================================= */}
          <header className="lg:sticky lg:top-0 lg:flex lg:max-h-screen lg:w-[48%] lg:flex-col lg:justify-between lg:py-24">
            <div>
              <h1 className="text-4xl font-bold tracking-tight text-slate-200 sm:text-5xl">
                <a href="#">Dhaval Verma</a>
              </h1>

              <h2 className="mt-3 text-lg font-medium tracking-tight text-slate-200 sm:text-xl">
                Full Stack Engineer
              </h2>

              <p className="mt-4 max-w-xs text-sm leading-normal text-slate-400">
                Building performant, accessible, and scalable web experiences with React, Next.js, and TypeScript.
              </p>



              {/* NAV MENU */}
              <nav className="nav hidden lg:block" aria-label="In-page jump links">
                <ul className="mt-16 w-max">
                  {navItems.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className={`nav-link group ${isActive ? 'active' : ''}`}
                        >
                          <span className="nav-indicator" />
                          <span className="nav-text">
                            {item.label}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </nav>
            </div>

            {/* SOCIAL LINKS & CONTACT (PROMINENT ICONS) */}
            <div className="mt-8 lg:mt-0">
              <ul className="ml-1 flex items-center gap-6" aria-label="Social media & Contact">
                <li>
                  <a
                    href="https://github.com/dhavalv3rma"
                    target="_blank"
                    rel="noreferrer"
                    className="block text-slate-400 hover:text-slate-200 transition-colors"
                    title="GitHub"
                  >
                    <span className="sr-only">GitHub</span>
                    <Github className="w-6 h-6" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://linkedin.com/in/dhavalverma"
                    target="_blank"
                    rel="noreferrer"
                    className="block text-slate-400 hover:text-slate-200 transition-colors"
                    title="LinkedIn"
                  >
                    <span className="sr-only">LinkedIn</span>
                    <Linkedin className="w-6 h-6" />
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.reddit.com/user/dhavalv3rma/"
                    target="_blank"
                    rel="noreferrer"
                    className="block text-slate-400 hover:text-slate-200 transition-colors"
                    title="Reddit"
                  >
                    <span className="sr-only">Reddit</span>
                    <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0zm5.01 4.744c.688 0 1.25.561 1.25 1.249a1.25 1.25 0 0 1-2.498.056l-2.597-.547-.8 3.747c1.824.07 3.48.632 4.674 1.488.308-.309.73-.491 1.196-.491.956 0 1.733.777 1.733 1.733 0 .658-.368 1.23-.907 1.52.025.214.038.43.038.647 0 3.297-3.903 5.97-8.718 5.97-4.814 0-8.717-2.673-8.717-5.97 0-.214.013-.428.037-.638a1.732 1.732 0 0 1-.94-1.529c0-.956.777-1.733 1.733-1.733.486 0 .924.2 1.235.523 1.21-.876 2.899-1.442 4.757-1.503l.933-4.373a.465.465 0 0 1 .555-.36l3.029.638a1.25 1.25 0 0 1 .499-.092zm-8.497 7.037c-.752 0-1.36.608-1.36 1.36s.608 1.36 1.36 1.36c.753 0 1.361-.608 1.361-1.36s-.608-1.36-1.361-1.36zm6.974 0c-.752 0-1.36.608-1.36 1.36s.608 1.36 1.36 1.36c.753 0 1.361-.608 1.361-1.36s-.608-1.36-1.361-1.36zm-5.466 3.655a.35.35 0 0 0-.247.598c.738.738 2.052.88 2.74.88.687 0 2.001-.142 2.74-.88a.35.35 0 0 0-.248-.598c-.532.532-1.637.666-2.492.666-.856 0-1.961-.134-2.493-.666z" />
                    </svg>
                  </a>
                </li>
                <li>
                  <a
                    href="mailto:dhavalverma@live.in"
                    className="block text-slate-400 hover:text-slate-200 transition-colors"
                    title="Email"
                  >
                    <span className="sr-only">Email</span>
                    <Mail className="w-6 h-6" />
                  </a>
                </li>
              </ul>
            </div>
          </header>

          {/* ========================================================= */}
          {/* RIGHT MAIN CONTENT (SCROLLABLE)                           */}
          {/* ========================================================= */}
          <main id="content" className="pt-24 lg:w-[52%] lg:py-24">

            {/* ABOUT SECTION */}
            <section
              id="about"
              className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24"
              aria-label="About me"
            >
              <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200">About</h2>
              </div>
              <div className="text-slate-400 text-base leading-relaxed space-y-4 font-normal">
                <p>
                  I'm a <strong className="text-slate-200 font-medium">Senior Full Stack Engineer with over 8 years of experience</strong> architecting and shipping production-grade, accessible web applications across fintech, SaaS platforms, and enterprise solutions.
                </p>
                <p>
                  My core focus is Frontend Engineering, with a strong emphasis on the React ecosystem, Next.js, and TypeScript. Throughout my career, I've worked on large-scale enterprise platforms, including migrating a legacy Silverlight application serving 35,000+ users to React, engineering real-time FX and MT5 streaming platforms, and establishing CI/CD automation with GitHub Actions.
                </p>
                <p>
                  Whether leading engineering teams, mentoring developers, or optimizing Core Web Vitals to elevate user experience, I advocate for clean component abstractions, rigorous TDD with Jest, and web accessibility (<strong className="text-slate-200 font-medium">WCAG</strong>) built right into the foundation of everything I ship.
                </p>
              </div>
            </section>

            {/* EXPERIENCE SECTION */}
            <section
              id="experience"
              className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24"
              aria-label="Work experience"
            >
              <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200">Experience</h2>
              </div>

              <div className="group/list">
                <ol className="space-y-12">

                  {/* AN IT Services */}
                  <li className="experience-card group">
                    <div className="experience-card-bg" />
                    <div className="relative z-10 grid gap-4 sm:grid-cols-8 sm:gap-6">
                      <header className="text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2 mt-1 whitespace-nowrap" aria-label="2024 to Present">
                        2024 — PRESENT
                      </header>
                      <div className="sm:col-span-6">
                        <h3 className="font-medium leading-snug text-slate-200">
                          <div>
                            <a
                              className="inline-flex items-baseline font-medium leading-snug text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group/link text-base"
                              href="https://anitservices.com/"
                              target="_blank"
                              rel="noreferrer"
                              aria-label="Senior Full Stack Engineer at AN IT Services (opens in a new tab)"
                            >
                              <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
                              <span>
                                Senior Full Stack Engineer ·{' '}
                                <span className="inline-block">
                                  AN IT Services
                                  <ArrowUpRight className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none ml-1 translate-y-px" />
                                </span>
                              </span>
                            </a>
                          </div>
                          <div className="text-xs text-slate-500 font-normal mt-0.5 mb-2">
                            Remote, Malaysia
                          </div>
                        </h3>

                        <p className="mt-2 text-sm text-slate-400 leading-normal">
                          Building and shipping scalable, high-performance web applications using <strong className="font-medium text-slate-200">React</strong>, <strong className="font-medium text-slate-200">Next.js</strong>, <strong className="font-medium text-slate-200">TypeScript</strong>, and modern backend technologies, with ownership across the application lifecycle from development to production. Responsible for full stack architecture and performance optimization, API development and integrations, <strong className="font-medium text-slate-200">Docker</strong>-based deployments, CI/CD automation with <strong className="font-medium text-slate-200">GitHub Actions</strong>, cloud infrastructure across <strong className="font-medium text-slate-200">Microsoft Azure</strong> and <strong className="font-medium text-slate-200">Alibaba Cloud</strong>, Linux server administration, <strong className="font-medium text-slate-200">Cloudflare</strong> DNS/WAF/Geo-IP configuration, production troubleshooting, and <strong className="font-medium text-slate-200">Microsoft 365</strong> administration across multiple domains and mail systems.
                        </p>

                        <p className="mt-3 text-xs text-slate-400">
                          <strong className="text-slate-300 font-medium">Clients: </strong>RS Finance, GFS Futures, Axel Private Markets
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {['React', 'Next.js', 'TypeScript', 'Docker', 'GitHub Actions', 'Azure', 'Alibaba Cloud', 'Cloudflare', 'Microsoft 365'].map((skill) => (
                            <span key={skill} className="skill-badge">{skill}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </li>

                  {/* TCS */}
                  <li className="experience-card group">
                    <div className="experience-card-bg" />
                    <div className="relative z-10 grid gap-4 sm:grid-cols-8 sm:gap-6">
                      <header className="text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2 mt-1 whitespace-nowrap" aria-label="2022 to 2024">
                        2022 — 2024
                      </header>
                      <div className="sm:col-span-6">
                        <h3 className="font-medium leading-snug text-slate-200">
                          <div>
                            <a
                              className="inline-flex items-baseline font-medium leading-snug text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group/link text-base"
                              href="https://www.tcs.com/"
                              target="_blank"
                              rel="noreferrer"
                              aria-label="Senior Frontend Developer at TCS (opens in a new tab)"
                            >
                              <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
                              <span>
                                Senior Frontend Developer ·{' '}
                                <span className="inline-block">
                                  TCS
                                  <ArrowUpRight className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none ml-1 translate-y-px" />
                                </span>
                              </span>
                            </a>
                          </div>
                          <div className="text-xs text-slate-500 font-normal mt-0.5 mb-2">
                            Hyderabad, IN (IT Analyst C2)
                          </div>
                        </h3>

                        <p className="mt-2 text-sm text-slate-400 leading-normal">
                          Modernized a large-scale B2B/B2C SaaS platform by migrating legacy <strong className="font-medium text-slate-200">Silverlight</strong> interfaces to <strong className="font-medium text-slate-200">React</strong>, supporting <strong className="font-medium text-slate-200">35,000+ active users</strong> through a smooth transition. Gained strong experience in API modernization, replacing <strong className="font-medium text-slate-200">SOAP services</strong> with <strong className="font-medium text-slate-200">REST APIs</strong>, while improving performance and maintainability. Introduced <strong className="font-medium text-slate-200">TDD</strong> practices with <strong className="font-medium text-slate-200">Jest</strong> to strengthen code quality and reduce production defects. Also developed client-facing delivery and coordination skills by managing T&M projects through <strong className="font-medium text-slate-200">ServiceNow</strong> and consistently meeting <strong className="font-medium text-slate-200">SLAs</strong>.
                        </p>

                        <p className="mt-3 text-xs text-slate-400">
                          <strong className="text-slate-300 font-medium">Clients: </strong>CRH Americas Materials
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {['React', 'TypeScript', 'REST APIs', 'Jest', 'TDD', 'ServiceNow', 'SaaS Migration'].map((skill) => (
                            <span key={skill} className="skill-badge">{skill}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </li>

                  {/* Dilate Digital */}
                  <li className="experience-card group">
                    <div className="experience-card-bg" />
                    <div className="relative z-10 grid gap-4 sm:grid-cols-8 sm:gap-6">
                      <header className="text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2 mt-1 whitespace-nowrap" aria-label="2021 to 2022">
                        2021 — 2022
                      </header>
                      <div className="sm:col-span-6">
                        <h3 className="font-medium leading-snug text-slate-200">
                          <div>
                            <a
                              className="inline-flex items-baseline font-medium leading-snug text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group/link text-base"
                              href="https://www.dilate.com.au/"
                              target="_blank"
                              rel="noreferrer"
                              aria-label="Web Developer at Dilate Digital (opens in a new tab)"
                            >
                              <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
                              <span>
                                Web Developer ·{' '}
                                <span className="inline-block">
                                  Dilate Digital
                                  <ArrowUpRight className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none ml-1 translate-y-px" />
                                </span>
                              </span>
                            </a>
                          </div>
                          <div className="text-xs text-slate-500 font-normal mt-0.5 mb-2">
                            Remote, Australia
                          </div>
                        </h3>

                        <p className="mt-2 text-sm text-slate-400 leading-normal">
                          Built high-performance, SEO-optimized websites with <strong className="font-medium text-slate-200">headless CMS</strong> architectures, gaining experience in web performance and <strong className="font-medium text-slate-200">Core Web Vitals</strong> optimization. Developed reusable <strong className="font-medium text-slate-200">React</strong> components that improved development speed and consistency across client projects.
                        </p>

                        <p className="mt-3 text-xs text-slate-400">
                          <strong className="text-slate-300 font-medium">Clients: </strong>True North, Perth City Skoda, Kustom Timber and others
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {['GatsbyJS', 'React', 'JavaScript', 'CSS3', 'Headless CMS', 'Core Web Vitals'].map((skill) => (
                            <span key={skill} className="skill-badge">{skill}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </li>

                  {/* Option Matrix */}
                  <li className="experience-card group">
                    <div className="experience-card-bg" />
                    <div className="relative z-10 grid gap-4 sm:grid-cols-8 sm:gap-6">
                      <header className="text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2 mt-1 whitespace-nowrap" aria-label="2019 to 2020">
                        2019 — 2020
                      </header>
                      <div className="sm:col-span-6">
                        <h3 className="font-medium leading-snug text-slate-200">
                          <div>
                            <a
                              className="inline-flex items-baseline font-medium leading-snug text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group/link text-base"
                              href="https://www.optionmatrix.com/"
                              target="_blank"
                              rel="noreferrer"
                              aria-label="UI Developer at Option Matrix (opens in a new tab)"
                            >
                              <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
                              <span>
                                UI Developer ·{' '}
                                <span className="inline-block">
                                  Option Matrix
                                  <ArrowUpRight className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none ml-1 translate-y-px" />
                                </span>
                              </span>
                            </a>
                          </div>
                          <div className="text-xs text-slate-500 font-normal mt-0.5 mb-2">
                            Hyderabad, IN
                          </div>
                        </h3>

                        <p className="mt-2 text-sm text-slate-400 leading-normal">
                          Developed, maintained and shipped <strong className="font-medium text-slate-200">production code</strong> for <strong className="font-medium text-slate-200">client portals</strong> and websites, gaining experience in real-world <strong className="font-medium text-slate-200">web development</strong>, client requirements and production delivery.
                        </p>

                        <p className="mt-3 text-xs text-slate-400">
                          <strong className="text-slate-300 font-medium">Clients: </strong>Instant Transport, TransReport Services, and Permishare
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {['Angular', 'React', 'JavaScript', 'Pattern Gallery', 'RAD'].map((skill) => (
                            <span key={skill} className="skill-badge">{skill}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </li>

                  {/* Amazon */}
                  <li className="experience-card group">
                    <div className="experience-card-bg" />
                    <div className="relative z-10 grid gap-4 sm:grid-cols-8 sm:gap-6">
                      <header className="text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2 mt-1 whitespace-nowrap" aria-label="2017 to 2019">
                        2017 — 2019
                      </header>
                      <div className="sm:col-span-6">
                        <h3 className="font-medium leading-snug text-slate-200">
                          <div>
                            <a
                              className="inline-flex items-baseline font-medium leading-snug text-slate-200 hover:text-teal-300 focus-visible:text-teal-300 group/link text-base"
                              href="https://www.amazon.com/"
                              target="_blank"
                              rel="noreferrer"
                              aria-label="OpTech IT Associate at Amazon (opens in a new tab)"
                            >
                              <span>
                                OpTech IT Associate ·{' '}
                                <span className="inline-block">
                                  Amazon
                                  <ArrowUpRight className="inline-block h-4 w-4 shrink-0 transition-transform group-hover/link:-translate-y-1 group-hover/link:translate-x-1 group-focus-visible/link:-translate-y-1 group-focus-visible/link:translate-x-1 motion-reduce:transition-none ml-1 translate-y-px" />
                                </span>
                              </span>
                            </a>
                          </div>
                        </h3>

                        <p className="mt-2 text-sm text-slate-400 leading-normal">
                          Developed the <strong className="font-medium text-slate-200">VBI Toolkit</strong>, a <strong className="font-medium text-slate-200">Chrome extension</strong> with seven productivity automation tools that increased operational throughput by <strong className="font-medium text-slate-200">78%</strong> across <strong className="font-medium text-slate-200">200+ employees</strong>. Also contributed to machine learning initiatives by training product matching models for Amazon’s robotic fulfillment facilities.
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5">
                          {['Vanilla JS', 'DOM APIs', 'Chrome Extension API', 'Machine Learning', 'Python'].map((skill) => (
                            <span key={skill} className="skill-badge">{skill}</span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </li>

                </ol>
              </div>

              {/* RESUME DOWNLOAD BUTTON */}
              <div className="mt-12">
                <a
                  href={`${import.meta.env.BASE_URL}resume.pdf`}
                  onClick={(e) => { e.preventDefault(); alert("Resume PDF download link clicked."); }}
                  className="inline-flex items-center gap-2 font-semibold text-slate-200 hover:text-teal-300 transition-colors group text-sm"
                >
                  <span>View & Download Full Resume</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </section>

            {/* PROJECTS & ACHIEVEMENTS SECTION */}
            <section
              id="projects"
              className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24"
              aria-label="Projects and Achievements"
            >
              <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200">Projects & Achievements</h2>
              </div>

              <div className="space-y-12">

                {/* VBI Toolkit */}
                <div className="experience-card group">
                  <div className="experience-card-bg" />
                  <div className="relative z-10">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <Sparkles className="w-4 h-4 text-teal-400 shrink-0" />
                        <h3 className="font-semibold text-slate-200 group-hover:text-teal-300 transition-colors text-base">
                          VBI Toolkit (Amazon Productivity Extension)
                        </h3>
                      </div>
                      <span className="text-xs text-amber-400 font-medium bg-amber-400/10 px-2.5 py-0.5 rounded-full border border-amber-400/20">
                        Edison Award '18
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                      Designed and built a suite of 7 browser productivity tools compiled into a single Chrome extension at Amazon. Increased team productivity by <strong className="text-slate-200 font-medium">78%</strong> across 200+ operational users.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {['JavaScript', 'Chrome Extension API', 'DOM APIs', 'Automation'].map(t => (
                        <span key={t} className="skill-badge">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Map My Team */}
                <div className="experience-card group">
                  <div className="experience-card-bg" />
                  <div className="relative z-10">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-teal-400 shrink-0" />
                        <h3 className="font-semibold text-slate-200 group-hover:text-teal-300 transition-colors text-base">
                          Map My Team (Dilate Digital)
                        </h3>
                      </div>
                      <span className="text-xs text-teal-300 font-medium bg-teal-400/10 px-2.5 py-0.5 rounded-full border border-teal-400/20">
                        Innovative Idea Award '22
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                      Created an interactive remote collaboration & team mapping platform to connect distributed remote teams across Australia and globally.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {['React', 'Maps API', 'Interactive UI', 'Remote Tooling'].map(t => (
                        <span key={t} className="skill-badge">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Beyond Excellence Award */}
                <div className="experience-card group">
                  <div className="experience-card-bg" />
                  <div className="relative z-10">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-amber-400 shrink-0" />
                        <h3 className="font-semibold text-slate-200 group-hover:text-teal-300 transition-colors text-base">
                          Beyond Excellence Award (TCS)
                        </h3>
                      </div>
                      <span className="text-xs text-slate-500 font-medium">2024</span>
                    </div>
                    <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                      Recognized for technical leadership during critical client escalations and achieving 100% on-time delivery while migrating <strong className="text-slate-200 font-medium">35,000+ users</strong> off legacy Silverlight to React.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {['Stakeholder Management', 'Technical Leadership', 'Client Escalations', 'SaaS Migration', 'Agile Delivery'].map(t => (
                        <span key={t} className="skill-badge">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Real-time FX Pricing Platform */}
                <div className="experience-card group">
                  <div className="experience-card-bg" />
                  <div className="relative z-10">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <Code className="w-4 h-4 text-teal-400 shrink-0" />
                        <h3 className="font-semibold text-slate-200 group-hover:text-teal-300 transition-colors text-base">
                          Real-Time FX & Commodities Live Quote Engine
                        </h3>
                      </div>
                    </div>
                    <p className="mt-2.5 text-sm text-slate-400 leading-relaxed">
                      Architected a real-time forex, metals, and oil pricing dashboard consuming live MT5 quote streams with sub-second latency updates via Express and Zustand.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {['Node.js', 'Express', 'React', 'Zustand', 'WebSockets / MT5'].map(t => (
                        <span key={t} className="skill-badge">{t}</span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>
            </section>

            {/* SKILLS SECTION */}
            <section
              id="skills"
              className="mb-16 scroll-mt-16 md:mb-24 lg:mb-32 lg:scroll-mt-24"
              aria-label="Technical Skills"
            >
              <div className="sticky top-0 z-20 -mx-6 mb-4 w-screen bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
                <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200">Skills</h2>
              </div>

              <div className="space-y-6">
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">Languages</h3>
                  <div className="flex flex-wrap gap-2">
                    {['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3 / SCSS'].map(s => (
                      <span key={s} className="skill-badge">{s}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">Frontend Frameworks & Libraries</h3>
                  <div className="flex flex-wrap gap-2">
                    {['React', 'Next.js', 'Angular', 'Redux', 'Zustand', 'GatsbyJS', 'Tailwind CSS'].map(s => (
                      <span key={s} className="skill-badge">{s}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">Backend & APIs</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Node.js', 'Express', 'REST APIs', 'SOAP Integration'].map(s => (
                      <span key={s} className="skill-badge">{s}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">Cloud, Infrastructure & CI/CD</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Microsoft Azure', 'Alibaba Cloud', 'Cloudflare', 'GitHub Actions', 'Docker'].map(s => (
                      <span key={s} className="skill-badge">{s}</span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">Developer Tools & Standards</h3>
                  <div className="flex flex-wrap gap-2">
                    {['Jest', 'Git', 'Postman', 'ServiceNow', 'i18n Localization', 'WCAG Accessibility', 'Core Web Vitals'].map(s => (
                      <span key={s} className="skill-badge">{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            </section>



            {/* FOOTER */}
            <footer className="pt-8 text-xs text-slate-500">
              <p>
                Built with <span className="text-slate-300 font-medium">React</span>, <span className="text-slate-300 font-medium">TypeScript</span>, <span className="text-slate-300 font-medium">Tailwind CSS</span> and ❤️.
              </p>
            </footer>

          </main>
        </div>
      </div>

      {/* FLOATING RESUME DOWNLOAD BAR (BLURRY STRIP ON MOBILE, FLOATING PILL ON DESKTOP) */}
      <div className="fixed bottom-0 inset-x-0 z-40 bg-slate-900/75 px-6 py-4 backdrop-blur flex justify-end items-center lg:bg-transparent lg:backdrop-blur-none lg:p-0 lg:bottom-6 lg:right-6 lg:left-auto lg:w-auto lg:pointer-events-none">
        <a
          href={`${import.meta.env.BASE_URL}resume.pdf`}
          target="_blank"
          rel="noreferrer"
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-slate-800/90 border border-slate-700/80 px-4 py-2.5 text-xs font-semibold text-slate-200 shadow-xl backdrop-blur-md hover:bg-slate-800 hover:border-teal-400/50 hover:text-teal-300 hover:shadow-teal-500/10 transition-all duration-300 group"
          title="Download Resume PDF"
        >
          <FileText className="w-4 h-4 text-teal-400 group-hover:scale-110 transition-transform" />
          <span>Resume</span>
          <Download className="w-3.5 h-3.5 opacity-70 group-hover:opacity-100 group-hover:translate-y-0.5 transition-all" />
        </a>
      </div>
    </div>
  );
}
