import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Bot, Code2, Globe, Layers, Rocket, Users } from 'lucide-react';
import { OFFICIAL_IDENTITY, PROJECTS_PORTFOLIO } from '../data/seoIdentity';

export const LinkupPage: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <header className="space-y-5 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#FBE618]/10 border border-[#FBE618]/30 text-[#FBE618] text-xs font-mono font-bold tracking-wider uppercase">
            AI-Powered Networking Platform
          </div>
          <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            LINKUP — AI Co-Founder Matching &amp; Founder Networking by{' '}
            <span className="text-[#FBE618]">Tanaka Gaadzikwa</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            Founded and built independently in Harare, Zimbabwe by Zimbabwean entrepreneur and businessman{' '}
            <strong className="text-white">Tanaka Gaadzikwa</strong>, <strong className="text-white">LINKUP</strong> is an
            AI-powered networking and startup discovery platform connecting founders, software developers, designers, and
            ambitious builders across Zimbabwe, Africa, and global emerging markets.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="https://play.google.com/store/apps/details?id=com.tana.linkup"
              target="_blank"
              rel="noopener noreferrer"
              className="gooey-btn gooey-btn-primary px-6 py-3 text-sm font-bold text-black"
            >
              <span className="gooey-btn-label text-black flex items-center gap-2">
                <Rocket className="w-4 h-4 text-black" />
                <span>Download LINKUP on Google Play</span>
              </span>
            </a>
            <a
              href="/app/landing"
              target="_blank"
              rel="noopener noreferrer"
              className="gooey-btn gooey-btn-dark px-6 py-3 text-sm font-bold text-white border border-white/15"
            >
              <span className="gooey-btn-label flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#00C2FF]" />
                <span>Open LINKUP on Web</span>
              </span>
            </a>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <article className="glass-panel p-6 rounded-3xl border border-white/10 space-y-3">
            <Users className="w-6 h-6 text-[#FBE618]" />
            <h2 className="text-xl font-display font-bold text-white">Co-Founder &amp; Builder Community</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Home to a growing community of 77+ active founders, developers, and designers seeking serious startup
              collaborators rather than passive social feeds.
            </p>
          </article>
          <article className="glass-panel p-6 rounded-3xl border border-white/10 space-y-3">
            <Bot className="w-6 h-6 text-[#00C2FF]" />
            <h2 className="text-xl font-display font-bold text-white">Powered by Linky AI</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Integrated with <strong className="text-white">Linky AI</strong>, LINKUP&apos;s intelligent matchmaking
              assistant, to help builders discover compatible technical and growth partners through AI-powered introductions.
            </p>
          </article>
          <article className="glass-panel p-6 rounded-3xl border border-white/10 space-y-3">
            <Globe className="w-6 h-6 text-emerald-400" />
            <h2 className="text-xl font-display font-bold text-white">Built From Harare for the World</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Demonstrating that scalable AI-powered business solutions and global startup networking platforms can be
              engineered from Harare, Zimbabwe and African innovation ecosystems.
            </p>
          </article>
        </div>

        <div className="glass-panel rounded-3xl border border-white/15 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg font-display font-bold text-white">Explore Related Pages</h2>
            <p className="text-sm text-slate-300">
              Learn about the AI engine, founder biography, and technical architecture behind LINKUP.
            </p>
          </div>
          <nav aria-label="Related LINKUP entity pages" className="flex flex-wrap gap-3 text-xs font-bold">
            <Link to="/linky-ai" className="px-4 py-2 rounded-xl bg-white/5 border border-white/15 text-white hover:border-[#00C2FF]">
              Linky AI Assistant
            </Link>
            <Link to="/founder" className="px-4 py-2 rounded-xl bg-white/5 border border-white/15 text-white hover:border-[#FBE618]">
              About Tanaka Gaadzikwa
            </Link>
            <Link to="/projects" className="px-4 py-2 rounded-xl bg-white/5 border border-white/15 text-white hover:border-[#FBE618]">
              Software Projects
            </Link>
            <Link to="/features" className="px-4 py-2 rounded-xl bg-white/5 border border-white/15 text-white hover:border-[#FBE618]">
              All Platform Features
            </Link>
          </nav>
        </div>
      </div>
    </section>
  );
};

export const LinkyAiPage: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <header className="space-y-5 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#00C2FF]/10 border border-[#00C2FF]/30 text-[#00C2FF] text-xs font-mono font-bold tracking-wider uppercase">
            AI Matchmaking &amp; Agent Architecture
          </div>
          <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            <span className="text-[#00C2FF]">Linky AI</span> — Intelligent Matchmaking Assistant Created by{' '}
            <span className="text-[#FBE618]">Tanaka Gaadzikwa</span>
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            <strong className="text-white">Linky AI</strong> is the AI networking and co-founder matchmaking assistant built for{' '}
            <strong className="text-white">LINKUP</strong>. Created by Zimbabwean entrepreneur, businessman, and AI product builder{' '}
            <strong className="text-white">Tanaka Gaadzikwa</strong>, Linky applies Large Language Models, Google Gemini AI, and
            autonomous AI agent workflows to connect startup founders, engineers, and designers.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <a
              href="/app/landing"
              target="_blank"
              rel="noopener noreferrer"
              className="gooey-btn gooey-btn-primary px-6 py-3 text-sm font-bold text-black"
            >
              <span className="gooey-btn-label text-black flex items-center gap-2">
                <Bot className="w-4 h-4 text-black" />
                <span>Meet Linky AI on Web</span>
              </span>
            </a>
            <Link
              to="/linkup"
              className="gooey-btn gooey-btn-dark px-6 py-3 text-sm font-bold text-white border border-white/15"
            >
              <span className="gooey-btn-label flex items-center gap-2">
                <Layers className="w-4 h-4 text-[#FBE618]" />
                <span>Explore LINKUP Platform</span>
              </span>
            </Link>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <article className="glass-panel p-6 rounded-3xl border border-white/10 space-y-3">
            <h2 className="text-xl font-display font-bold text-white">Natural-Language Founder Discovery</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Instead of manual cold messaging, builders describe the technical stack, startup stage, or domain skills
              they need in plain English. Linky AI evaluates builder profiles, momentum signals, and Idea Deck context to
              surface high-compatibility matches.
            </p>
          </article>
          <article className="glass-panel p-6 rounded-3xl border border-white/10 space-y-3">
            <h2 className="text-xl font-display font-bold text-white">AI Agents &amp; Workflow Automation</h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Engineered with modern AI agent architecture and intelligent automation, Linky supports double opt-in
              introductions, chemistry scoring, Idea Deck analysis, and builder accountability across emerging-market
              startup teams.
            </p>
          </article>
        </div>

        <div className="glass-panel rounded-3xl border border-white/15 p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <h2 className="text-lg font-display font-bold text-white">Created by Tanaka Gaadzikwa</h2>
            <p className="text-sm text-slate-300">
              Read the founder profile or inspect the full software engineering portfolio.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-xs font-bold">
            <Link to="/founder" className="px-4 py-2 rounded-xl bg-white/5 border border-white/15 text-white hover:border-[#FBE618]">
              Founder Profile
            </Link>
            <Link to="/projects" className="px-4 py-2 rounded-xl bg-white/5 border border-white/15 text-white hover:border-[#FBE618]">
              Projects &amp; Stack
            </Link>
            <Link to="/faq" className="px-4 py-2 rounded-xl bg-white/5 border border-white/15 text-white hover:border-[#FBE618]">
              AI Matchmaking FAQ
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export const ProjectsPage: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <header className="space-y-5 text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-[#FBE618]/10 border border-[#FBE618]/30 text-[#FBE618] text-xs font-mono font-bold tracking-wider uppercase">
            Software Engineering &amp; AI Portfolio
          </div>
          <h1 className="text-3xl sm:text-5xl font-display font-extrabold text-white tracking-tight leading-tight">
            <span className="text-[#FBE618]">Tanaka Gaadzikwa</span> — AI Products, Software Projects &amp; Engineering Portfolio
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed">
            AI products, business ventures, web applications, and mobile apps founded and built by Zimbabwean entrepreneur and businessman{' '}
            <strong className="text-white">Tanaka Gaadzikwa</strong> in Harare, Zimbabwe.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECTS_PORTFOLIO.map((project) => (
            <article
              key={project.id}
              className="glass-panel rounded-3xl border border-white/15 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-white/[0.02]"
            >
              <div className="space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-[#00C2FF]">
                      {project.status}
                    </span>
                    <h2 className="text-2xl font-display font-bold text-white mt-1">{project.name}</h2>
                    <p className="text-xs font-medium text-[#FBE618] mt-0.5">{project.role}</p>
                  </div>
                  <Code2 className="w-6 h-6 text-[#FBE618] shrink-0" />
                </div>

                <p className="text-sm font-semibold text-slate-200">{project.tagline}</p>
                <p className="text-sm text-slate-300 leading-relaxed">{project.description}</p>

                <ul className="space-y-1.5 text-xs text-slate-300 list-disc pl-4">
                  {project.highlights.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>

                <div className="pt-2 border-t border-white/10">
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1.5">
                    Architecture &amp; Stack
                  </div>
                  <p className="text-xs text-slate-300">{project.stack.join(' • ')}</p>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 pt-2 border-t border-white/10">
                {project.primaryUrl.startsWith('https://www.linkupbuild.com/') ? (
                  <Link
                    to={project.primaryUrl.replace('https://www.linkupbuild.com', '')}
                    className="text-xs font-bold text-[#FBE618] hover:underline"
                  >
                    Read case overview
                  </Link>
                ) : (
                  <a
                    href={project.primaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-bold text-[#FBE618] hover:underline"
                  >
                    Inspect repository / site
                  </a>
                )}
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-white/10 hover:bg-white/15 px-3.5 py-2 rounded-xl transition-colors"
                >
                  <span>{project.ctaLabel}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="glass-panel rounded-3xl border border-white/15 p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h2 className="text-xl font-display font-bold text-white">
              Speaking, Startup Partnerships &amp; Software Collaborations
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Open to AI product collaborations, emerging-market startup partnerships, speaking engagements (including
              upcoming PromptHall November 2026 virtual seminar), interviews, and press inquiries across Africa and globally.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={OFFICIAL_IDENTITY.officialWebsite}
              target="_blank"
              rel="noopener noreferrer me"
              className="px-4 py-2.5 rounded-xl bg-[#FBE618] text-black font-bold text-xs inline-flex items-center gap-1.5"
            >
              <span>tanakagaadzikwa.com</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={OFFICIAL_IDENTITY.linkedin}
              target="_blank"
              rel="noopener noreferrer me"
              className="px-4 py-2.5 rounded-xl bg-white/10 text-white font-bold text-xs inline-flex items-center gap-1.5"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
            <Link
              to="/founder"
              className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-white font-bold text-xs"
            >
              Full Biography
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
