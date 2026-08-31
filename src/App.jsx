import React, { useState, useEffect } from 'react';
import Scene3D from './components/Scene3D';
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
    <span className="bg-cyan-900 text-white mx-1">
      {currentText}
      <span className="inline-block w-[2px] h-[1em] ml-[1px] align-middle bg-cyan-400 animate-pulse" />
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

export default function App() {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filteredProjects = selectedFilter === 'all' 
    ? PROJECTS 
    : PROJECTS.filter(p => p.category === selectedFilter);

  return (
    <main id="portfolio-container" className="relative bg-[#07090e] text-slate-100 min-h-screen selection:bg-cyan-500 selection:text-black">
      <Scene3D />

      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-6 md:px-12 py-4 backdrop-blur-md border-b border-slate-800/60 bg-[#07090e]/60">
        <div className="flex items-center gap-2 font-mono font-bold text-sm md:text-base tracking-wider text-cyan-400">
          <Terminal className="w-4 h-4 text-cyan-400" />
          <span>ARJUN_PAWAR<span className="animate-pulse">_</span></span>
        </div>
        <nav className="flex items-center gap-4 md:gap-7 font-mono text-xs md:text-sm">
          <a href="#about" className="text-slate-400 hover:text-cyan-400 transition-colors">/about</a>
          <a href="#experience" className="text-slate-400 hover:text-cyan-400 transition-colors">/experience</a>
          <a href="#systems" className="text-slate-400 hover:text-cyan-400 transition-colors">/systems</a>
          <a href="#projects" className="text-slate-400 hover:text-cyan-400 transition-colors">/deployments</a>
          <a href="#contact" className="text-slate-400 hover:text-cyan-400 transition-colors">/contact</a>
        </nav>
      </header>

      <section id="about" className="relative z-10 min-h-screen flex flex-col justify-center px-6 md:px-20 max-w-4xl">
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight leading-[1.05] mb-6">
          Where Mathematics, <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-purple-400">
            Hardware & Code Converge.
          </span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-slate-300 font-light leading-relaxed mb-6 max-w-2xl">
          I'm <TypewriterText text="Arjun Pawar" />.<br />
          Second year undergraduate obsessed with electronics, robotics, and quantitative systems. I like to take up challenging stuff, and spend my time tinkering and learning new things.
        </p>

        <div className="flex flex-wrap gap-4">
          <a
            href="#projects"
            className="px-6 py-3 rounded-xl bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition-all flex items-center gap-2 shadow-lg shadow-cyan-500/20 text-sm"
          >
            Explore Projects <ArrowUpRight className="w-4 h-4" />
          </a>
          <a
            href="https://github.com/arjunpawar2007ap-arch"
            target="_blank"
            rel="noreferrer"
            className="px-6 py-3 rounded-xl border border-slate-800 bg-slate-950/70 hover:border-slate-600 hover:bg-slate-900 transition-all flex items-center gap-2 text-sm text-slate-200"
          >
            <GithubIcon className="w-4 h-4" /> GitHub Repository
          </a>
        </div>
      </section>

  
      <section id="experience" className="relative z-10 min-h-screen flex flex-col justify-center px-6 md:px-20 py-24">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider mb-2">
            <Briefcase className="w-4 h-4" /> Experience & Research
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Roles & Initiatives</h2>
          <p className="text-slate-400 mb-10 text-sm md:text-base leading-relaxed">
            Academic research, open-source initiatives, and engineering teams.
          </p>

          <div className="relative border-l border-slate-800 ml-3 space-y-8">
            {EXPERIENCES.map((exp, idx) => (
              <div key={idx} className="relative pl-7 group">
                
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-slate-950 border-2 border-cyan-500/80 group-hover:border-cyan-400 group-hover:scale-110 transition-all">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-400 mx-auto mt-[3px]" />
                </div>

                <div className="p-6 rounded-2xl border border-slate-800/80 bg-[#0c1017]/85 backdrop-blur-md hover:border-cyan-500/40 hover:shadow-xl hover:shadow-cyan-500/5 transition-all">
                  <div className="flex flex-wrap justify-between items-start gap-2 mb-2">
                    <div>
                      <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {exp.role}
                      </h3>
                      <div className="flex items-center gap-2 text-sm text-indigo-300 font-medium mt-0.5">
                        <Building2 className="w-3.5 h-3.5 text-indigo-400" />
                        {exp.org}
                      </div>
                    </div>

                    <div className="flex flex-col sm:items-end gap-1">
                      {exp.badge && (
                        <span className="font-mono text-[11px] px-2 py-0.5 rounded border border-cyan-500/30 bg-cyan-500/10 text-cyan-300 w-max">
                          {exp.badge}
                        </span>
                      )}
                      <span className="flex items-center gap-1 font-mono text-xs text-slate-400">
                        <Calendar className="w-3 h-3 text-slate-500" />
                        {exp.period}
                      </span>
                    </div>
                  </div>

                  <p className="text-slate-300 text-sm leading-relaxed mt-3 mb-4">
                    {exp.detail}
                  </p>

                  {exp.tags && (
                    <div className="flex flex-wrap gap-1.5 pt-3 border-t border-slate-800/60">
                      {exp.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="text-[11px] font-mono text-slate-400 bg-slate-900 px-2.5 py-0.5 rounded border border-slate-800/50">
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

     
      <section id="systems" className="relative z-10 min-h-screen flex flex-col justify-center items-end px-6 md:px-20 py-20">
        <div className="max-w-xl w-full flex flex-col items-end text-right">
          <div className="inline-flex items-center gap-2 text-cyan-400 font-mono text-xs uppercase tracking-wider mb-2">
            <span>Engineering Tooling</span>
            <Activity className="w-4 h-4" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-white">Technical Repertoire</h2>
          <p className="text-slate-400 mb-8 text-sm md:text-base leading-relaxed">
            First-principles numerical methods, discrete time-domain simulation frameworks, CAD suites, and machine learning pipelines.
          </p>

          <div className="grid grid-cols-1 gap-4 w-full">
            {SKILL_DOMAINS.map((domain, index) => (
              <div key={index} className="p-5 rounded-2xl border border-slate-800/80 bg-slate-950/70 backdrop-blur-md flex flex-col items-end">
                <h3 className="text-sm font-semibold text-indigo-300 font-mono mb-3 flex items-center gap-2">
                  <span>{domain.category}</span>
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                </h3>
                <div className="flex flex-wrap justify-end gap-2">
                  {domain.items.map((item, idx) => (
                    <span key={idx} className="px-2.5 py-1 rounded-md text-xs font-mono bg-slate-900 border border-slate-800/80 text-slate-300">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section id="projects" className="relative z-10 min-h-screen flex flex-col justify-center px-6 md:px-20 py-24">
        <div className="flex flex-col md:flex-row md:justify-between md:items-end w-full mb-10 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-indigo-400 font-mono text-xs uppercase tracking-wider mb-2">
              <Code2 className="w-4 h-4" /> Direct First-Principles Code
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">Featured Projects</h2>
          </div>

          <div className="flex flex-wrap gap-2 font-mono text-xs">
            {[
              { label: 'All', val: 'all' },
              { label: 'Physics', val: 'physics' },
              { label: 'Hardware', val: 'hardware' },
              { label: 'AI', val: 'ai' }
            ].map((filter) => (
              <button
                key={filter.val}
                onClick={() => setSelectedFilter(filter.val)}
                className={`px-3.5 py-1.5 rounded-lg border transition-all ${
                  selectedFilter === filter.val
                    ? 'border-cyan-500/80 bg-cyan-500/20 text-cyan-300 font-semibold'
                    : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-700 hover:text-slate-200'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl w-full mx-auto">
          {filteredProjects.map((proj, idx) => {
            const IconComponent = proj.icon;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl border border-slate-800/80 bg-[#0c1017]/85 backdrop-blur-md flex flex-col justify-between hover:border-cyan-500/50 hover:shadow-2xl hover:shadow-cyan-500/10 transition-all group"
              >
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 group-hover:border-cyan-500/40 text-cyan-400 transition-colors">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <a 
                      href={proj.link} 
                      target="_blank" 
                      rel="noreferrer" 
                      className="text-slate-400 hover:text-white transition-colors p-1"
                      title="View GitHub Repository"
                    >
                      <GithubIcon className="w-4 h-4" />
                    </a>
                  </div>

                  <div className="text-[11px] font-mono text-indigo-400 font-medium mb-1 uppercase tracking-wider">
                    {proj.tag}
                  </div>

                  <h3 className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors mb-2 leading-snug">
                    {proj.name}
                  </h3>

                  <p className="text-slate-400 text-xs leading-relaxed mb-6">
                    {proj.desc}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-800/60">
                  <span className="inline-block font-mono text-[11px] px-2.5 py-1 rounded bg-slate-900/90 border border-slate-800 text-slate-300">
                    {proj.specs}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

  
      <section id="contact" className="relative z-10 min-h-screen flex flex-col justify-center items-center px-6 text-center">
        <div className="max-w-xl w-full p-8 md:p-12 rounded-3xl border border-slate-800 bg-[#090d14]/80 backdrop-blur-xl shadow-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-cyan-500/30 bg-cyan-500/10 text-cyan-400 font-mono text-xs mb-4">
            <ShieldCheck className="w-3.5 h-3.5" /> OPEN FOR RESEARCH & ENGINEERING
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4 tracking-tight">Initiate Transmission</h2>

          <div className="flex flex-wrap justify-center gap-3.5 mb-8">
            <a
              href="mailto:arjunpawar2007ap@gmail.com"
              className="px-5 py-3 rounded-xl bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition-all flex items-center gap-2 shadow-lg shadow-cyan-500/20 text-sm"
            >
              <Mail className="w-4 h-4" /> Send Email
            </a>
            <a
              href="https://www.linkedin.com/in/arjun-pawar-959177277/"
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 rounded-xl border border-slate-700 bg-slate-900/70 hover:border-slate-500 hover:bg-slate-800 transition-all flex items-center gap-2 text-sm text-slate-200"
            >
              <LinkedinIcon className="w-4 h-4 text-[#0077B5]" /> LinkedIn
            </a>
            <a
              href="https://github.com/arjunpawar2007ap-arch"
              target="_blank"
              rel="noreferrer"
              className="px-5 py-3 rounded-xl border border-slate-700 bg-slate-900/70 hover:border-slate-500 hover:bg-slate-800 transition-all flex items-center gap-2 text-sm text-slate-200"
            >
              <GithubIcon className="w-4 h-4" /> GitHub
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}