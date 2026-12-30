import React, { useState, useEffect } from 'react';
import BlackHole from './components/BlackHole';
import GridOverlay from './components/GridOverlay';
import { 
  Terminal, 
  ArrowUpRight, 
  Mail, 
  ExternalLink, 
  Code2, 
  Layers, 
  Cpu, 
  Zap, 
  Atom, 
  Eye, 
  Compass, 
  ShieldCheck, 
  Sparkles, 
  Activity,
  Briefcase,
  Calendar,
  Building2
} from 'lucide-react';

const GithubIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const LinkedinIcon = ({ className = "w-4 h-4" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.2V10.9H6.46M7.83 6.25c-.9 0-1.63.73-1.63 1.63a1.63 1.63 0 0 0 1.63 1.63c.9 0 1.63-.73 1.63-1.63 0-.9-.73-1.63-1.63-1.63z" />
  </svg>
);

function TypewriterText({ text = "Arjun Pawar" }) {
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const typingSpeed = isDeleting ? 40 : 85;

    const timer = setTimeout(() => {
      if (!isDeleting) {
        setCurrentText(text.substring(0, currentText.length + 1));
        if (currentText.length === text.length) {
          setTimeout(() => setIsDeleting(true), 2500);
        }
      } else {
        setCurrentText(text.substring(0, currentText.length - 1));
        if (currentText.length === 0) {
          setIsDeleting(false);
        }
      }
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [currentText, isDeleting, text]);

  return (
    <span className="mx-1">
      {currentText}
      <span className="inline-block w-[2px] h-[1em] align-middle bg-current" />
    </span>
  );
}

const EXPERIENCES = [
  {
    role: "Contributor",
    org: "GirlScript Summer of Code",
    period: "August, 2026 — Present",
    badge: "AI AGENTS TRACK",
    detail: "Selected as a Contributor for GSSoC 2026 - AI Agents Track, organized by GirlScript Foundation in collaboration with Smartly Labs.",
    tags: ["AI Agents", "Open Source", "Autonomous Workflows"]
  },
  {
    role: "Undergraduate Student Researcher",
    org: "SYSCON, IIT Bombay",
    period: "June, 2026 — Present",
    badge: "SURP RESEARCH",
    detail: "Selected for the Summer Undergraduate Research Programme (SURP), working under the supervision of Prof. Rajasekhar Anguluri, on 'Evaluation of FinBERT Architecture and Adversarial Robustness in Financial Sentiment Analysis'.",
    tags: ["FinBERT", "Adversarial Robustness", "NLP", "PyTorch"]
  },
  {
    role: "Trainee",
    org: "Team TorqueX, IITB",
    period: "October, 2025 — March, 2026",
    badge: "MOTORSPORTS & MEDIA",
    detail: "Managed media outreach by creating posts and generating content ideas to increase team visibility and audience engagement.",
    tags: ["Technical Communication", "Outreach", "Autonomous Systems"]
  }
];

const PROJECTS = [
  {
    name: "Relativistic_BlackHole-sim",
    tag: "Physics / Rendering",
    category: "physics",
    icon: Atom,
    specs: "160k Photons · Schwarzschild Metric",
    desc: "Schwarzschild geodesic ray tracer. 160k photon paths integrated through curved spacetime. Accretion disk lensing from first principles pure numpy.",
    link: "https://github.com/arjunpawar2007ap-arch/Relativistic_BlackHole_ray-traced_Render.git",
  },
  {
    name: "Computational Design & FEA of a V12 Engine",
    tag: "CAD & Structural",
    category: "hardware",
    icon: Layers,
    specs: "Fusion 360 · SimScale FEA",
    desc: "Full V12 parametric CAD in Fusion 360 -> pistons, crankshaft, block, heads, manifolds. Component-level FEA in SimScale.",
    link: "https://github.com/arjunpawar2007ap-arch/V12_ENGINE.git",
  },
  {
    name: "EchoSight: Real-Time Assistive Navigation",
    tag: "Computer Vision",
    category: "ai",
    icon: Eye,
    specs: "Real-Time Detection · Voice Spatializer",
    desc: "A camera-based navigation aid that detects nearby obstacles and announces them through prioritized voice alerts for visually impaired users.",
    link: "https://github.com/arjunpawar2007ap-arch/Echosight-Real_time_assistive_navigation_system_for_the_blind.git",
  },
  {
    name: "4bit_CPU_datapath",
    tag: "Embedded Hardware",
    category: "hardware",
    icon: Cpu,
    specs: "600+ Transistors · LTspice & Logisim",
    desc: "Designed from first principles. 600+ transitors, 900+ resistors hand placed and simulated in LTspice and Logisim.",
    link: "https://github.com/arjunpawar2007ap-arch/4Bit_CPU_datapath.git",
  },
];

const SKILL_DOMAINS = [
  {
    category: "Computational Physics & Simulation",
    items: ["NumPy", "FDTD Modeling", "RK4 Integrators", "Lagrangian Mechanics", "Relativistic Ray Tracing", "ODE Solvers", "MATLAB"]
  },
  {
    category: "Hardware & Mechanical Design",
    items: ["Autodesk Fusion 360", "SimScale FEA", "SolidWorks", "LTspice", "Logisim", "Circuit Schematics", "GD&T"]
  },
  {
    category: "Software, Vision & Systems",
    items: ["Python", "C++", "PyTorch", "OpenCV", "React.js", "Linux CLI", "Git / GitHub", "REST APIs"]
  }
];

function Letters() {
  let i = 0;
  return "Where Mathematics, Hardware & Code Converge.".split(' ').map((word, w) => (
    <React.Fragment key={w}>
      <span className={`inline-block whitespace-nowrap ${word === 'Converge.' ? 'accent-word' : ''}`}>
        {[...word].map((c, k) => <span key={k} className="letter" style={{ animationDelay: `${i++ * 18}ms` }}>{c}</span>)}
      </span>{' '}
    </React.Fragment>
  ));
}

export default function App() {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filteredProjects = selectedFilter === 'all' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === selectedFilter);

  return (
    <main id="portfolio-container" className="relative bg-page min-h-screen ">
      {import.meta.env.DEV && <GridOverlay />}
      <BlackHole />

      <header className="grid12 fixed top-0 left-0 w-full z-50 items-center py-4 gap-y-2 bg-page border-b border-line">
        <div className="col-span-full md:col-span-4 flex items-center gap-2 small font-bold">
          <Terminal className="w-4 h-4" />
          <span>ARJUN_PAWAR<span className="text-accent">_</span></span>
        </div>
        <nav className="col-span-full md:col-span-8 flex flex-wrap md:justify-end gap-x-4 gap-y-1 small">
          <a href="#about" className="link">/about</a>
          <a href="#experience" className="link">/experience</a>
          <a href="#systems" className="link">/systems</a>
          <a href="#projects" className="link">/deployments</a>
          <a href="#contact" className="link">/contact</a>
        </nav>
      </header>

      <section id="about" className="relative z-10">
        <div className="story">
          <div className="stage">
        <div className="hero scene-a grid12">
                    <h1 className="display col-span-full" aria-label="Where Mathematics, Hardware & Code Converge.">
            <span aria-hidden="true"><Letters /></span>
          </h1>
          <p className="rise col-span-full md:col-span-6 mt-6 text-soft" style={{ animationDelay: '750ms' }}>
            Second year undergraduate obsessed with electronics, robotics, and quantitative systems.
          </p>
          <div className="rise col-start-1 col-span-full mt-12" style={{ animationDelay: '900ms' }}>
            <a href="#projects" className="btn btn-main">Explore Projects <ArrowUpRight className="arrow w-4 h-4" /></a>
          </div>
        </div>
            <div className="hero scene-b grid12">
          <p className="col-span-full md:col-span-6 measure">
            I'm <TypewriterText text="Arjun Pawar" />.<br />
            I like to take up challenging stuff, and spend my time tinkering and learning new things.
          </p>
          <a href="https://github.com/arjunpawar2007ap-arch" target="_blank" rel="noreferrer" className="link col-span-full justify-self-start mt-6">GitHub Repository</a>
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="grid12 relative z-10 min-h-screen content-center py-24">
        <div className="col-span-full md:col-span-8">
          <div className="inline-flex items-center gap-2 small mb-2">
            <Briefcase className="w-4 h-4" /> Experience & Research
          </div>
          <h2 className="title font-bold mb-4">Roles & Initiatives</h2>
          <p className="text-soft mb-12 small body">
            Academic research, open-source initiatives, and engineering teams.
          </p>

          <div className="relative  ml-3 space-y-12">
            {EXPERIENCES.map((exp, idx) => (
              <div key={idx} className="group">

                <div className="p-6 rounded-2xl border border-line hover:border-soft transition-all">
                  <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                    <div>
                      <h3 className="body font-bold transition-colors">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2 small font-bold mt-1">
                        <Building2 className="w-3.5 h-3.5" />
                        {exp.org}
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1">
                      {exp.badge && (
                        <span className="small px-2 py-1 rounded border border-line w-max">
                          {exp.badge}
                        </span>
                      )}
                      <span className="flex items-center gap-1 small text-soft">
                        <Calendar className="w-3 h-3 text-soft" />
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  <p className="small mt-4 mb-4">
                    {exp.detail}
                  </p>

                  {exp.tags && (
                    <div className="flex flex-wrap gap-2 pt-4 border-t border-line">
                      {exp.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="small text-soft px-2 py-1 rounded border border-line">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

     
      <section id="systems" className="grid12 relative z-10 min-h-screen content-center py-24">
        <div className="col-span-full md:col-start-7 md:col-span-6">
          <div className="inline-flex items-center gap-2 small mb-2">
            <span>Engineering Tooling</span>
            <Activity className="w-4 h-4" />
          </div>
          <h2 className="title font-bold mb-4">Technical Repertoire</h2>
          <p className="text-soft mb-8 small body">
            First-principles numerical methods, discrete time-domain simulation frameworks, CAD suites, and machine learning pipelines.
          </p>

          <div className="grid grid-cols-1 gap-4 w-full">
            {SKILL_DOMAINS.map((domain, index) => (
              <div key={index} className="p-6 rounded-2xl border border-line flex flex-col">
                <h3 className="small font-bold mb-4 flex items-center gap-2">
                  <span>{domain.category}</span>
                  <Sparkles className="w-4 h-4" />
                </h3>
                <div className="flex flex-wrap gap-2">
                  {domain.items.map((item, idx) => (
                    <span key={idx} className="px-2 py-1 rounded-md small border border-line">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section id="projects" className="grid12 relative z-10 min-h-screen content-center py-24">
        <div className="col-span-full flex flex-col md:flex-row md:justify-between md:items-end mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 small mb-2">
              <Code2 className="w-4 h-4" /> Direct First-Principles Code
            </div>
            <h2 className="title font-bold">Featured Projects</h2>
          </div>

          <div className="flex flex-wrap gap-2 small">
            {[
              { label: 'All', val: 'all' },
              { label: 'Physics', val: 'physics' },
              { label: 'Hardware', val: 'hardware' },
              { label: 'AI', val: 'ai' }
            ].map((filter) => (
              <button
                key={filter.val}
                onClick={() => setSelectedFilter(filter.val)}
                aria-pressed={selectedFilter === filter.val}
                className="btn chip"
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 col-span-full">
          {filteredProjects.map((proj, idx) => {
            const IconComponent = proj.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl border border-line flex flex-col justify-between hover:border-soft transition-all group"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-2 rounded-xl border border-line hover:border-soft transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <a 
                      href={proj.link} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="text-soft transition-colors p-1"
                      title="View GitHub Repository"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  </div>

                  <div className="small font-bold mb-1">
                    {proj.tag}
                  </div>

                  <h3 className="body font-bold transition-colors mb-2">
                    {proj.name}
                  </h3>

                  <p className="text-soft small mb-6">
                    {proj.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-line">
                  <span className="inline-block small px-2 py-1 rounded border border-line">
                    {proj.specs}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

  
      <section id="contact" className="grid12 relative z-10 min-h-screen content-center py-24">
        <div className="col-span-full md:col-start-4 md:col-span-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-line small mb-4">
            <ShieldCheck className="w-3.5 h-3.5" /> OPEN FOR RESEARCH & ENGINEERING
          </div>
          <h2 className="title mb-4 ">Initiate Transmission</h2>

          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <a
              href="mailto:arjunpawar2007ap@gmail.com"
              className="btn btn-main"
            >
              <Mail className="w-4 h-4" /> Send Email
            </a>
            <a
              href="https://www.linkedin.com/in/arjun-pawar-959177277/"
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              <LinkedinIcon className="w-4 h-4" /> LinkedIn
            </a>
            <a
              href="https://github.com/arjunpawar2007ap-arch"
              target="_blank"
              rel="noreferrer"
              className="btn"
            >
              <GithubIcon className="w-4 h-4" /> GitHub
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}