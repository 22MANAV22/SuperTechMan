/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  Code2, 
  Database, 
  Cpu, 
  ChevronRight, 
  ArrowRight, 
  CheckCircle2, 
  Menu, 
  X, 
  Layers, 
  Zap, 
  ShieldCheck, 
  Globe, 
  BarChart3, 
  Search, 
  Layout, 
  Rocket, 
  Activity,
  Github,
  Twitter,
  Linkedin,
  Mail
} from 'lucide-react';

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'glass py-4' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
            <Layers className="text-white w-5 h-5" />
          </div>
          <span className="text-xl font-display font-bold tracking-tighter">SUPERTECHMAN</span>
        </div>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/70">
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#tech" className="hover:text-white transition-colors">Technology</a>
          <a href="#projects" className="hover:text-white transition-colors">Projects</a>
          <a href="#process" className="hover:text-white transition-colors">Process</a>
          <button className="bg-white text-black px-5 py-2 rounded-full hover:bg-white/90 transition-all">
            Start Your Project
          </button>
        </div>

        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 glass border-t border-white/10 p-6 flex flex-col gap-4 md:hidden"
          >
            <a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
            <a href="#tech" onClick={() => setMobileMenuOpen(false)}>Technology</a>
            <a href="#projects" onClick={() => setMobileMenuOpen(false)}>Projects</a>
            <a href="#process" onClick={() => setMobileMenuOpen(false)}>Process</a>
            <button className="bg-white text-black px-5 py-3 rounded-xl w-full">Start Your Project</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[120px] animate-pulse-slow" />
        <div className="absolute inset-0 bg-grid opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block py-1 px-3 rounded-full glass text-xs font-medium text-blue-400 mb-6 border border-blue-500/20">
            Next-Gen Engineering Partner
          </span>
          <h1 className="text-5xl md:text-8xl font-display font-bold tracking-tight mb-8 leading-[1.1]">
            Engineering the Future with <br />
            <span className="text-gradient">Software, Data & AI</span>
          </h1>
          <p className="text-lg md:text-xl text-white/60 max-w-2xl mx-auto mb-10 leading-relaxed">
            SUPERTECHMAN builds scalable software platforms, modern data ecosystems, and AI-powered solutions that help businesses innovate faster.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="group bg-white text-black px-8 py-4 rounded-full font-semibold flex items-center gap-2 hover:scale-105 transition-all">
              Start Your Project
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 rounded-full font-semibold glass hover:bg-white/10 transition-all">
              Explore Our Solutions
            </button>
          </div>
        </motion.div>

        {/* Floating UI Elements */}
        <div className="mt-20 relative hidden lg:block">
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-20 top-0 glass p-4 rounded-2xl w-64 text-left border-blue-500/30"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                <Activity className="text-blue-400 w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-white/40">Real-time Processing</div>
                <div className="text-sm font-bold">99.9% Efficiency</div>
              </div>
            </div>
            <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden">
              <div className="h-full w-3/4 bg-blue-500" />
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
            className="absolute -right-20 top-20 glass p-4 rounded-2xl w-64 text-left border-purple-500/30"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
                <Cpu className="text-purple-400 w-5 h-5" />
              </div>
              <div>
                <div className="text-xs text-white/40">AI Model Training</div>
                <div className="text-sm font-bold">Active Learning</div>
              </div>
            </div>
            <div className="flex gap-1">
              {[1,2,3,4,5].map(i => (
                <div key={i} className={`h-8 w-full rounded-sm ${i < 4 ? 'bg-purple-500/50' : 'bg-white/5'}`} />
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const TrustIndicators = () => {
  const metrics = [
    { label: "Projects Delivered", value: "100+" },
    { label: "Global Clients", value: "50+" },
    { label: "Years Experience", value: "10+" },
  ];

  return (
    <section className="py-20 border-y border-white/5 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
          {metrics.map((m, i) => (
            <div key={i} className="text-center">
              <div className="text-4xl md:text-5xl font-display font-bold mb-2 text-gradient">{m.value}</div>
              <div className="text-white/40 uppercase tracking-widest text-xs font-semibold">{m.label}</div>
            </div>
          ))}
        </div>
        
        <div className="flex flex-wrap items-center justify-center gap-12 opacity-30 grayscale">
          {/* Mock Logos */}
          {['STRIPE', 'VERCEL', 'OPENAI', 'DATABRICKS', 'META'].map(logo => (
            <span key={logo} className="text-xl font-display font-bold tracking-tighter">{logo}</span>
          ))}
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const services = [
    {
      title: "Software Development",
      desc: "Custom platforms, cloud-native apps, microservices, and enterprise systems built with modern architectures.",
      icon: <Code2 className="w-8 h-8 text-blue-400" />,
      color: "from-blue-500/20 to-transparent"
    },
    {
      title: "Data Engineering",
      desc: "Modern data pipelines, real-time analytics, and big data architecture for data-driven organizations.",
      icon: <Database className="w-8 h-8 text-emerald-400" />,
      color: "from-emerald-500/20 to-transparent"
    },
    {
      title: "Artificial Intelligence",
      desc: "Machine learning systems, AI automation, and predictive analytics to power intelligent decision making.",
      icon: <Cpu className="w-8 h-8 text-purple-400" />,
      color: "from-purple-500/20 to-transparent"
    }
  ];

  return (
    <section id="services" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Core Expertise</h2>
          <p className="text-white/50 max-w-xl mx-auto">We specialize in the three pillars of modern digital transformation.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <motion.div
              key={i}
              whileHover={{ y: -10 }}
              className={`group relative p-8 rounded-3xl glass border-white/5 overflow-hidden`}
            >
              <div className={`absolute inset-0 bg-gradient-to-b ${s.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="relative z-10">
                <div className="mb-6 p-3 bg-white/5 rounded-2xl w-fit">{s.icon}</div>
                <h3 className="text-2xl font-display font-bold mb-4">{s.title}</h3>
                <p className="text-white/50 leading-relaxed mb-8">{s.desc}</p>
                <button className="flex items-center gap-2 text-sm font-bold group-hover:gap-3 transition-all">
                  Learn More <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const TechStack = () => {
  const stacks = [
    { name: "Languages", items: ["Python", "Java", "Scala", "SQL", "TypeScript"] },
    { name: "Data", items: ["Spark", "Kafka", "Airflow", "Snowflake", "Databricks"] },
    { name: "Cloud", items: ["AWS", "Azure", "GCP"] },
    { name: "AI", items: ["TensorFlow", "PyTorch", "LangChain"] },
  ];

  return (
    <section id="tech" className="py-32 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-8">Modern Technology Ecosystem</h2>
            <p className="text-white/50 mb-10 leading-relaxed">
              We leverage the most advanced tools and frameworks to build high-performance systems that scale with your business needs.
            </p>
            <div className="grid grid-cols-2 gap-8">
              {stacks.map((s, i) => (
                <div key={i}>
                  <div className="text-blue-400 font-bold text-sm mb-4 uppercase tracking-widest">{s.name}</div>
                  <ul className="space-y-2">
                    {s.items.map(item => (
                      <li key={item} className="text-white/70 flex items-center gap-2">
                        <div className="w-1 h-1 bg-white/20 rounded-full" /> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          
          <div className="relative">
            <div className="aspect-square glass rounded-full flex items-center justify-center p-12 border-white/5">
              <div className="w-full h-full rounded-full border border-dashed border-white/10 animate-spin-slow flex items-center justify-center">
                <div className="w-3/4 h-3/4 rounded-full border border-dashed border-white/20 animate-spin-reverse flex items-center justify-center">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center shadow-[0_0_50px_rgba(59,130,246,0.5)]">
                    <Layers className="text-white w-8 h-8" />
                  </div>
                </div>
              </div>
              {/* Floating Icons */}
              <div className="absolute top-10 right-10 p-3 glass rounded-xl"><Code2 className="w-6 h-6 text-blue-400" /></div>
              <div className="absolute bottom-10 left-10 p-3 glass rounded-xl"><Database className="w-6 h-6 text-emerald-400" /></div>
              <div className="absolute top-1/2 -right-4 p-3 glass rounded-xl"><Cpu className="w-6 h-6 text-purple-400" /></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  const projects = [
    {
      title: "AI Recommendation Engine",
      metric: "40% Increase in Engagement",
      desc: "Deep learning model processing user behavior in real-time.",
      tag: "AI / ML"
    },
    {
      title: "Real-time Data Platform",
      metric: "1M+ Records / Second",
      desc: "Scalable data pipeline built with Kafka and Spark.",
      tag: "Data Engineering"
    },
    {
      title: "Cloud SaaS Infrastructure",
      metric: "99.99% Uptime Guaranteed",
      desc: "Global microservices architecture on AWS.",
      tag: "Software Dev"
    }
  ];

  return (
    <section id="projects" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-xl">
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Featured Projects</h2>
            <p className="text-white/50">Showcasing our ability to solve complex engineering challenges.</p>
          </div>
          <button className="text-blue-400 font-bold flex items-center gap-2 hover:gap-3 transition-all">
            View All Case Studies <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((p, i) => (
            <div key={i} className="group cursor-pointer">
              <div className="aspect-[4/3] glass rounded-3xl mb-6 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-600/10 group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-6 left-6 py-1 px-3 glass rounded-full text-[10px] font-bold uppercase tracking-widest">{p.tag}</div>
              </div>
              <h3 className="text-xl font-bold mb-2">{p.title}</h3>
              <div className="text-blue-400 font-bold text-sm mb-3">{p.metric}</div>
              <p className="text-white/40 text-sm">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Process = () => {
  const steps = [
    { title: "Discovery", desc: "Understanding goals and constraints." },
    { title: "Architecture", desc: "Designing scalable systems." },
    { title: "Development", desc: "Agile engineering cycles." },
    { title: "Testing", desc: "Rigorous quality assurance." },
    { title: "Deployment", desc: "Safe production release." },
    { title: "Scaling", desc: "Continuous optimization." },
  ];

  return (
    <section id="process" className="py-32 bg-white/[0.01]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Our Development Process</h2>
          <p className="text-white/50">A systematic approach to engineering excellence.</p>
        </div>

        <div className="relative">
          <div className="absolute top-1/2 left-0 right-0 h-px bg-white/10 hidden lg:block" />
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {steps.map((s, i) => (
              <div key={i} className="relative z-10 text-center">
                <div className="w-12 h-12 rounded-full glass flex items-center justify-center mx-auto mb-6 border-white/20 font-display font-bold text-blue-400">
                  0{i+1}
                </div>
                <h4 className="font-bold mb-2">{s.title}</h4>
                <p className="text-white/40 text-xs leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="pt-32 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Layers className="text-white w-5 h-5" />
              </div>
              <span className="text-xl font-display font-bold tracking-tighter">SUPERTECHMAN</span>
            </div>
            <p className="text-white/40 text-sm leading-relaxed mb-8">
              Engineering the future of enterprise technology through advanced software, data, and AI solutions.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 glass rounded-lg hover:text-blue-400 transition-colors"><Twitter className="w-4 h-4" /></a>
              <a href="#" className="p-2 glass rounded-lg hover:text-blue-400 transition-colors"><Linkedin className="w-4 h-4" /></a>
              <a href="#" className="p-2 glass rounded-lg hover:text-blue-400 transition-colors"><Github className="w-4 h-4" /></a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-sm text-white/40">
              <li><a href="#" className="hover:text-white transition-colors">Software Development</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Data Engineering</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Artificial Intelligence</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cloud Solutions</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Company</h4>
            <ul className="space-y-4 text-sm text-white/40">
              <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Case Studies</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-6">Newsletter</h4>
            <p className="text-white/40 text-sm mb-4">Get the latest insights on tech trends.</p>
            <div className="flex gap-2">
              <input type="email" placeholder="Email" className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm w-full focus:outline-none focus:border-blue-500" />
              <button className="p-2 bg-white text-black rounded-lg"><Mail className="w-4 h-4" /></button>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center pt-12 border-t border-white/5 gap-6">
          <div className="text-white/30 text-xs">
            © 2026 SUPERTECHMAN Engineering. All rights reserved.
          </div>
          <div className="flex gap-8 text-xs text-white/30">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="font-sans selection:bg-blue-500/30">
      <Navbar />
      
      <main>
        <Hero />
        
        <TrustIndicators />
        
        <Services />
        
        <TechStack />

        <section className="py-32 relative overflow-hidden">
          <div className="absolute inset-0 bg-blue-600/5 blur-[150px]" />
          <div className="max-w-7xl mx-auto px-6 relative z-10">
            <div className="glass p-12 md:p-20 rounded-[40px] border-white/5 text-center">
              <h2 className="text-3xl md:text-6xl font-display font-bold mb-8">Why SUPERTECHMAN?</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
                {[
                  { title: "Elite Talent", desc: "Top 1% engineering minds from global tech hubs.", icon: <Zap className="text-yellow-400" /> },
                  { title: "AI Native", desc: "Deep expertise in generative and predictive AI systems.", icon: <Cpu className="text-purple-400" /> },
                  { title: "Enterprise Grade", desc: "Security and scalability built into every line of code.", icon: <ShieldCheck className="text-blue-400" /> }
                ].map((item, i) => (
                  <div key={i}>
                    <div className="mb-4">{item.icon}</div>
                    <h4 className="text-xl font-bold mb-2">{item.title}</h4>
                    <p className="text-white/50 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <Projects />

        <Process />

        <section className="py-32">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20">
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Industry Solutions</h2>
              <p className="text-white/50">Tailored technology for diverse sectors.</p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {['FinTech', 'Healthcare', 'E-commerce', 'SaaS', 'Analytics', 'AI Native'].map(industry => (
                <div key={industry} className="glass p-6 rounded-2xl text-center hover:border-blue-500/50 transition-colors group">
                  <div className="text-sm font-bold group-hover:text-blue-400 transition-colors">{industry}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-32 relative">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative z-10"
            >
              <h2 className="text-4xl md:text-7xl font-display font-bold mb-10 leading-tight">
                Let's Build the <br />
                <span className="text-gradient">Future Together</span>
              </h2>
              <button className="bg-white text-black px-10 py-5 rounded-full font-bold text-lg hover:scale-105 transition-all shadow-[0_0_50px_rgba(255,255,255,0.2)]">
                Start Your Project
              </button>
            </motion.div>
            
            {/* Decorative background for CTA */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl opacity-20 pointer-events-none">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-600 blur-[120px] rounded-full" />
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
