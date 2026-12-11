import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  CirclePlay,
  Code2,
  Compass,
  Layers3,
  Menu,
  MoveUpRight,
  Orbit,
  Play,
  Send,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import ContactForm from "./components/ContactForm.jsx";
import Analytics from "./components/Analytics.jsx";
import SectionHeading from "./components/SectionHeading.jsx";
import VideoModal from "./components/VideoModal.jsx";
import { processSteps, products, projects, reasons, services, technologies } from "./data/site.js";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "What we build", href: "#products" },
  { label: "Our work", href: "#work" },
  { label: "About", href: "#about" },
];
const filters = ["All", "AI Solutions", "Web Applications", "Mobile Applications", "ERP Platforms", "Business Intelligence", "Automation Systems"];
const contactEmail = import.meta.env.VITE_CONTACT_EMAIL || "hello@opennestdigital.com";
const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
};

function Brand() {
  return (
    <a className="brand" href="#home" aria-label="OpenNest Digital Solutions home">
      <span className="brand-mark"><img src="/open-nest-logo.png" alt="" /></span>
      <span className="brand-name">OpenNest<span>DIGITAL SOLUTIONS</span></span>
    </a>
  );
}

function App() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const visibleProjects = useMemo(
    () => activeFilter === "All" ? projects : projects.filter((project) => project.type === activeFilter),
    [activeFilter],
  );

  return (
    <>
      <Analytics />
      <header className="site-header">
        <div className="container header-inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Main navigation">
            {navLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}
          </nav>
          <a className="header-cta" href="#contact">Let’s talk <ArrowUpRight size={15} /></a>
          <button className="mobile-menu-toggle" onClick={() => setMobileMenuOpen((open) => !open)} aria-label={mobileMenuOpen ? "Close menu" : "Open menu"} aria-expanded={mobileMenuOpen}>
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav className="mobile-nav" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} aria-label="Mobile navigation">
              {navLinks.map((link) => <a key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)}>{link.label}<ArrowUpRight size={15} /></a>)}
              <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Schedule a consultation<ArrowRight size={15} /></a>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid-pattern" />
          <div className="hero-orb hero-orb-one" />
          <div className="hero-orb hero-orb-two" />
          <div className="container hero-layout">
            <motion.div className="hero-copy" initial="hidden" animate="visible" variants={reveal}>
              <span className="hero-kicker" aria-label="Software, AI, automation, analytics">
                {["SOFTWARE", "AI", "AUTOMATION", "ANALYTICS"].map((item) => (
                  <span className="hero-kicker-item" key={item}>
                    <span className="status-dot" aria-hidden="true" />
                    <span>{item}</span>
                  </span>
                ))}
              </span>
              <h1>Software, AI, and Digital Systems <span>Engineered for Growth.</span></h1>
              <p className="hero-subtitle">Open Nest Digital Solutions helps startups, SMEs, and enterprises build software platforms, AI-powered systems, employee management software, billing solutions, ERP platforms, analytics dashboards, and scalable digital products.</p>
              <div className="hero-actions">
                <a className="button button-primary" href="#contact">Schedule a consultation <ArrowRight size={17} /></a>
                <a className="button button-ghost" href="#work"><CirclePlay size={18} /> Explore our work</a>
              </div>
              <div className="hero-proof">
                <div className="proof-avatars" aria-hidden="true"><span>O</span><span>N</span><span>+</span></div>
                <p><strong>A thoughtful technology partner</strong><br />For startups, SMEs, and enterprise teams</p>
              </div>
            </motion.div>
            <motion.div className="hero-art" initial={{ opacity: 0, scale: 0.96, x: 14 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.16 }}>
              <div className="art-glow" />
              <div className="art-panel">
                <div className="art-topbar"><div className="window-dots"><i /><i /><i /></div><span>open nest / ecosystem</span><span className="live-tag"><i /> LIVE SYSTEMS</span></div>
                <div className="art-main">
                  <div className="art-sidebar"><div className="sidebar-logo"><span /></div><i /><i /><i /><i /><i /></div>
                  <div className="art-content">
                    <div className="art-greeting"><div><span>OPEN NEST BUSINESS SUITE · TODAY</span><h3>Your business at a glance <span>✦</span></h3><p>One connected view of people, finance, and operations.</p></div><div className="user-chip">ON</div></div>
                    <div className="metric-row">
                      <div className="metric"><span>EMPLOYEES</span><strong>247</strong><small className="metric-footnote">Across your teams</small></div>
                      <div className="metric"><span>INVOICES</span><strong>432</strong><small className="metric-footnote">This month</small></div>
                      <div className="metric"><span>REVENUE</span><strong>₹4.8M</strong><small className="metric-footnote metric-positive">↗ 12.4%</small></div>
                      <div className="metric"><span>AI INSIGHTS</span><strong className="metric-active"><i /> Active</strong><small className="metric-footnote">All systems ready</small></div>
                    </div>
                    <div className="art-bottom-grid">
                      <div className="art-chart"><div className="chart-label"><strong>Business overview</strong><span>Last 7 days⌄</span></div><div className="chart-graph"><div className="chart-y-axis"><i>100</i><i>75</i><i>50</i><i>25</i></div><div className="chart-lines"><i /><i /><i /><i /><svg viewBox="0 0 320 110" preserveAspectRatio="none" aria-label="Rising business performance chart"><path d="M0 86 C25 82 35 65 62 71 S94 80 114 57 S148 71 169 44 S200 57 220 36 S247 47 265 25 S296 38 320 7" /></svg><div className="chart-labels"><span>MON</span><span>TUE</span><span>WED</span><span>THU</span><span>FRI</span><span>SAT</span><span>SUN</span></div></div></div></div>
                      <div className="art-assistant"><div className="assistant-icon"><Sparkles size={14} /></div><span>OPEN NEST AI</span><strong>Your team is 12% more focused this week.</strong><p>Based on your latest workflow data.</p><span className="assistant-link">View insights <ArrowUpRight size={12} /></span></div>
                    </div>
                    <div className="art-footer"><span><i /> All systems operational</span><span>Updated just now</span></div>
                  </div>
                </div>
              </div>
              <div className="float-card float-card-ai"><span className="float-icon"><Sparkles size={15} /></span><span><b>Intelligence, built in</b><small>AI that works for you</small></span><i className="float-indicator" /></div>
              <div className="float-card float-card-cloud"><span className="float-icon float-icon-teal"><Orbit size={16} /></span><span><b>Designed to scale</b><small>Ready for what’s next</small></span><ArrowUpRight size={15} /></div>
            </motion.div>
          </div>
          <div className="container hero-bottom"><span>BUSINESS SOFTWARE, BUILT AROUND YOU</span><a href="#services" aria-label="Scroll to services"><ArrowDown size={16} /></a><span>WHERE INNOVATION FINDS ITS NEST.</span></div>
        </section>

        <section className="trust-strip" aria-label="Our focus">
          <div className="container trust-inner"><span>SOFTWARE THAT MOVES BUSINESS FORWARD</span><div><i /> Custom-built <i /> AI-enabled <i /> Ready to grow <i /> Built around you</div></div>
        </section>

        <section className="section services-section" id="services">
          <div className="container">
            <SectionHeading eyebrow="WHAT WE DO" title={<>Technology with a job to do.</>} description="From a single application to connected business systems, we build practical digital solutions around your next opportunity." />
            <div className="service-grid">
              {services.map(({ icon: Icon, title, text, number }, index) => (
                <motion.a className="service-card" href="#contact" key={title} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={{ ...reveal, visible: { ...reveal.visible, transition: { ...reveal.visible.transition, delay: index * 0.045 } } }}>
                  <div className="service-top"><span className="service-icon"><Icon size={20} strokeWidth={1.7} /></span><span className="service-number">{number}</span></div>
                  <h3>{title}</h3><p>{text}</p>
                  <span className="card-arrow"><ArrowUpRight size={16} /></span>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        <section className="section products-section" id="products">
          <div className="container">
            <SectionHeading eyebrow="WHAT WE BUILD" title={<>The right tools for <span className="heading-accent">real work.</span></>} description="Flexible, industry-ready products that bring everyday business operations into better focus." />
            <div className="product-grid">
              {products.map(({ icon: Icon, title, description, features, useCase, color, image }, index) => (
                <motion.article className="product-card" key={title} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={{ ...reveal, visible: { ...reveal.visible, transition: { ...reveal.visible.transition, delay: index * 0.04 } } }}>
                  <div className={`product-illustration ${color}`}>
                    <img className="product-photo" src={image} alt="" loading="lazy" decoding="async" />
                    <span className="product-photo-overlay" aria-hidden="true" />
                    <span className="product-photo-icon" aria-hidden="true"><Icon size={18} strokeWidth={1.8} /></span>
                  </div>
                  <div className="product-copy"><h3>{title}</h3><p>{description}</p><div className="product-benefits"><span>BUILT FOR</span><strong>{useCase}</strong></div><ul>{features.map((feature) => <li key={feature}><Check size={14} />{feature}</li>)}</ul></div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section className="section portfolio-section" id="work">
          <div className="container">
            <div className="portfolio-heading">
              <SectionHeading eyebrow="PORTFOLIO" title={<>Complex work.<br /><span className="heading-accent">Made tangible.</span></>} description="Explore product concepts and walkthroughs across AI, web and mobile applications, ERP, analytics, and automation." />
              <a className="text-button portfolio-cta" href="#contact">Have a project in mind? <ArrowRight size={16} /></a>
            </div>
            <div className="portfolio-toolbar"><div className="filter-list" role="group" aria-label="Filter portfolio by category">{filters.map((filter) => <button key={filter} onClick={() => setActiveFilter(filter)} className={activeFilter === filter ? "active" : ""} aria-pressed={activeFilter === filter}>{filter}</button>)}</div><span>{visibleProjects.length} PROJECT CONCEPTS</span></div>
            <motion.div className="project-grid" layout>
              <AnimatePresence mode="popLayout">
                {visibleProjects.map((project, index) => {
                  return (
                    <motion.article className="project-card" key={project.title} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.25, delay: index * 0.025 }}>
                      <button className={`project-visual ${project.color}`} onClick={() => setSelectedProject(project)} aria-label={`Play ${project.title} walkthrough`}>
                        <div className="project-mockup"><div className="mockup-sidebar"><span /><i /><i /><i /><i /></div><div className="mockup-content"><div className="mockup-header"><span /><i /></div><div className="mockup-kpis"><i /><i /><i /></div><div className="mockup-charts"><span /><span /></div><div className="mockup-table"><i /><i /><i /></div></div></div>
                        <span className="project-play"><Play size={17} fill="currentColor" /></span><span className="concept-badge"><span /> CONCEPT DEMO</span>
                      </button>
                      <div className="project-copy"><div className="project-tags"><span>{project.industry}</span>{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><h3>{project.title}</h3><p>{project.description}</p><button className="project-open" onClick={() => setSelectedProject(project)} aria-label={`View ${project.title} video details`}><MoveUpRight size={17} /></button></div>
                    </motion.article>
                  );
                })}
              </AnimatePresence>
            </motion.div>
            <div className="portfolio-note"><Sparkles size={17} /><p>These are illustrative product concepts, not client case studies. We don’t publish unverified client outcomes—let’s talk about the results your business needs.</p></div>
          </div>
        </section>

        <section className="why-section section" id="about">
          <div className="container why-layout">
            <div className="why-copy">
              <SectionHeading eyebrow="WHY OPEN NEST" title={<>A technology partner that sees the <span className="heading-accent">whole picture.</span></>} description="Great software is more than code. It’s a better way for your business to work, adapt, and grow." />
              <a className="button button-dark" href="#contact">Build something meaningful <ArrowRight size={17} /></a>
            </div>
            <div className="reason-grid">
              {reasons.map(({ icon: Icon, title, description }, index) => <motion.article className="reason-card" key={title} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={{ ...reveal, visible: { ...reveal.visible, transition: { ...reveal.visible.transition, delay: index * 0.06 } } }}><span className="reason-icon"><Icon size={20} strokeWidth={1.7} /></span><h3>{title}</h3><p>{description}</p></motion.article>)}
            </div>
          </div>
        </section>

        <section className="technology-section">
          <div className="container technology-layout"><div><span className="eyebrow">OUR TOOLKIT</span><h2>Modern by design.<br />Practical by choice.</h2><p>We use proven technologies that make sense for your product, your team, and where you want to go next.</p></div><div className="tech-cloud">{technologies.map((technology, index) => <motion.span key={technology} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.035 }}>{technology}</motion.span>)}</div></div>
        </section>

        <section className="section process-section">
          <div className="container">
            <SectionHeading eyebrow="HOW WE WORK" title={<>Clarity at every step.</>} description="A collaborative, considered process that keeps your goals close from first conversation through launch." />
            <div className="process-track">
              {processSteps.map(({ title, description }, index) => <motion.article className="process-step" key={title} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.3 }} variants={{ ...reveal, visible: { ...reveal.visible, transition: { ...reveal.visible.transition, delay: index * 0.08 } } }}><div className="process-step-top"><span>{String(index + 1).padStart(2, "0")}</span><div className="process-node">{index === 0 ? <Compass size={17} /> : index === 1 ? <Sparkles size={17} /> : index === 2 ? <Code2 size={17} /> : index === 3 ? <Send size={17} /> : <ShieldCheck size={17} />}</div></div><h3>{title}</h3><p>{description}</p></motion.article>)}
            </div>
          </div>
        </section>

        <section className="section partnership-section">
          <div className="container partnership-card">
            <div className="partnership-orbit"><div className="orbit-ring orbit-ring-one" /><div className="orbit-ring orbit-ring-two" /><div className="orbit-center"><span className="orbit-core">✦</span></div><i className="orbit-dot orbit-dot-one" /><i className="orbit-dot orbit-dot-two" /><i className="orbit-dot orbit-dot-three" /></div>
            <div className="partnership-copy"><span className="eyebrow">A BETTER WAY FORWARD</span><h2>Your next big idea deserves a team that’s all in.</h2><p>Thoughtful engineering, genuine collaboration, and a shared focus on what matters to your business.</p><a className="button button-primary" href="#contact">Start a conversation <ArrowRight size={17} /></a></div>
            <div className="partnership-points"><span><Check size={15} /> Direct, collaborative partnership</span><span><Check size={15} /> Solutions shaped around your needs</span><span><Check size={15} /> Support that continues after launch</span></div>
          </div>
        </section>

        <section className="contact-section section" id="contact">
          <div className="container contact-layout">
            <div className="contact-intro"><span className="eyebrow">LET’S MAKE IT HAPPEN</span><h2>Tell us what you’re <span>thinking.</span></h2><p>Whether you have a clear brief or an early idea, we’d love to hear what you’re working on.</p>
              <div className="contact-direct"><span className="contact-direct-icon"><Send size={17} /></span><div><small>PREFER EMAIL?</small><a href={`mailto:${contactEmail}`}>{contactEmail} <ArrowUpRight size={14} /></a></div></div>
              <div className="contact-location"><span className="location-pin"><span /></span><span>Kolkata, India<br /><small>Working with teams everywhere</small></span></div>
              <div className="contact-quote"><span>“</span><p>Good partnerships start with a good conversation.</p></div>
            </div>
            <div className="contact-form-card"><div className="form-card-heading"><div><span className="eyebrow">YOUR PROJECT, YOUR WAY</span><h3>Let’s talk about it.</h3></div><ChevronDown size={18} /></div><ContactForm /></div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand"><p className="footer-tagline">Where Innovation Finds Its Nest.</p><div className="footer-socials"><a href="https://www.linkedin.com/" target="_blank" rel="noreferrer" aria-label="Open Nest on LinkedIn">in</a><a href="https://github.com/" target="_blank" rel="noreferrer" aria-label="Open Nest on GitHub"><Code2 size={16} /></a><a href={`mailto:${contactEmail}`} aria-label="Email Open Nest"><Send size={15} /></a></div></div>
            <div className="footer-links"><div><h4>Explore</h4><a href="#services">Services</a><a href="#products">What we build</a><a href="#work">Selected work</a><a href="#about">Why Open Nest</a></div><div><h4>Capabilities</h4><a href="#services">Software & mobile</a><a href="#services">AI & automation</a><a href="#services">Business platforms</a><a href="#services">Cloud & analytics</a></div><div><h4>Get in touch</h4><a href={`mailto:${contactEmail}`}>{contactEmail}</a><a href="#contact">Kolkata, India</a><a href="#contact">Start a project <ArrowUpRight size={13} /></a></div></div>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} · Thoughtfully built in Kolkata.</span><span>Thoughtfully built for what’s next <span className="footer-star">✦</span></span><a href="#home">Back to top ↑</a></div>
        </div>
      </footer>

      <AnimatePresence>{selectedProject && <VideoModal project={selectedProject} onClose={() => setSelectedProject(null)} />}</AnimatePresence>
    </>
  );
}

export default App;
