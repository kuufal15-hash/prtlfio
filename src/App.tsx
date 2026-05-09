import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  Code2, 
  Smartphone, 
  Database, 
  Palette, 
  ChevronRight,
  Menu,
  X,
  MapPin,
  Calendar,
  Send
} from 'lucide-react';
import { useState, useEffect, type FormEvent } from 'react';

// Data from Resume PDF
const RESUME_DATA = {
  name: "YOUR NAME",
  title: "Front End Web Developer & Mobile App Developer",
  summary: "Proactive IT student and developer specializing in front-end web development and cross-platform mobile application development. Experienced in building responsive websites with HTML, CSS, and JavaScript, as well as hybrid mobile apps using React Native.",
  contact: {
    email: "your.email@gmail.com",
    phone: "+63 XXX XXX XXXX",
    location: "Philippines",
    profile: "onlinejobs.ph/[your-profile]"
  },
  skills: {
    web: ["HTML5", "CSS3", "JavaScript", "Responsive Design", "Tailwind CSS", "Next.js"],
    mobile: ["React Native", "Hybrid Mobile Dev", "Cross-Platform"],
    backend: ["SQL", "Python", "Database Design", "Node.js", "MySQL", "SQLite"],
    design: ["Figma", "Canva", "UI/UX Design"]
  },
  projects: [
    {
      title: "Responsive Website Development",
      category: "Web Development",
      description: "Developed responsive websites with modern layouts, interactive UI components, and form validations. Created wireframes and high-fidelity mockups in Figma before implementation.",
      tech: ["HTML", "CSS", "JavaScript", "Figma"],
      image: "https://picsum.photos/seed/web/800/600"
    },
    {
      title: "Mobile Application Development",
      category: "Mobile",
      description: "Built cross-platform mobile apps using React Native for iOS and Android. Integrated REST APIs, local storage, navigation, and state management.",
      tech: ["React Native", "REST API", "State Management"],
      image: "https://picsum.photos/seed/mobile/800/600"
    },
    {
      title: "Database & Backend Solutions",
      category: "Backend",
      description: "Designed relational database schemas using MySQL and SQLite. Created Python scripts for data processing and backend integration.",
      tech: ["MySQL", "SQLite", "Python"],
      image: "https://picsum.photos/seed/db/800/600"
    },
    {
      title: "UI/UX Design Projects",
      category: "Design",
      description: "Designed user interfaces and prototypes for web and mobile applications. Created marketing materials and presentation designs for clients.",
      tech: ["Figma", "Canva"],
      image: "https://picsum.photos/seed/design/800/600"
    }
  ],
  education: {
    school: "[Your University Name]",
    degree: "BS Information Technology (3rd Year)",
    expected: "Expected [Year]"
  }
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);

    const observerOptions = {
      root: null,
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0,
    };

    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    const sections = ['home', 'about', 'projects', 'skills', 'contact'];
    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
  ];

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass py-4' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-display uppercase tracking-tighter"
        >
          <a href="#home">{RESUME_DATA.name.split(' ')[0]}</a>
        </motion.div>
        
        <div className="hidden md:flex gap-8 items-center text-sm uppercase tracking-widest font-medium">
          {navLinks.map((link) => (
            <a 
              key={link.id}
              href={`#${link.id}`} 
              className={`transition-all duration-300 ${activeSection === link.id ? 'text-accent opacity-100' : 'text-white opacity-60 hover:opacity-100'}`}
            >
              {link.label}
              {activeSection === link.id && (
                <motion.div layoutId="activeNav" className="h-px bg-accent w-full" />
              )}
            </a>
          ))}
          <a 
            href="#contact" 
            className={`px-6 py-2 rounded-full transition-all ${activeSection === 'contact' ? 'bg-accent text-white border-accent' : 'border border-white/20 text-white hover:bg-white hover:text-black opacity-70 hover:opacity-100'}`}
          >
            Connect
          </a>
        </div>

        <button 
          className="md:hidden"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass border-t border-white/10"
          >
            <div className="flex flex-col p-6 gap-4 uppercase text-sm tracking-widest font-semibold">
              <a href="#about" onClick={() => setIsMobileMenuOpen(false)} className={activeSection === 'about' ? 'text-accent' : ''}>About</a>
              <a href="#projects" onClick={() => setIsMobileMenuOpen(false)} className={activeSection === 'projects' ? 'text-accent' : ''}>Projects</a>
              <a href="#skills" onClick={() => setIsMobileMenuOpen(false)} className={activeSection === 'skills' ? 'text-accent' : ''}>Skills</a>
              <a href="#contact" onClick={() => setIsMobileMenuOpen(false)} className={activeSection === 'contact' ? 'text-accent' : ''}>Contact</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex flex-col justify-center items-center overflow-hidden pt-20">
      <div className="container mx-auto px-6 z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs uppercase tracking-[0.4em] text-accent font-bold mb-4 block">
            {RESUME_DATA.education.degree}
          </span>
          <h1 className="text-6xl md:text-[10vw] font-display uppercase leading-[0.8] mb-8 tracking-tighter">
            {RESUME_DATA.name}
          </h1>
        </motion.div>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="max-w-2xl mx-auto text-lg md:text-xl text-white/60 font-light leading-relaxed mb-12"
        >
          {RESUME_DATA.title}. Crafting digital experiences with precision and passion.
        </motion.p>
      </div>

      {/* Marquee background */}
      <div className="absolute bottom-20 w-full opacity-5 pointer-events-none select-none">
        <div className="marquee font-display text-[20vw] uppercase whitespace-nowrap">
          <div className="marquee-content">
            <span>{RESUME_DATA.name} • </span>
            <span>{RESUME_DATA.name} • </span>
            <span>{RESUME_DATA.name} • </span>
            <span>{RESUME_DATA.name} • </span>
          </div>
          <div className="marquee-content">
            <span>{RESUME_DATA.name} • </span>
            <span>{RESUME_DATA.name} • </span>
            <span>{RESUME_DATA.name} • </span>
            <span>{RESUME_DATA.name} • </span>
          </div>
        </div>
      </div>
    </section>
  );
};

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-[#080808]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
          <div>
            <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tighter">Featured Works</h2>
            <p className="text-white/40 mt-4 max-w-md">A selection of academic and personal projects showcasing my technical growth.</p>
          </div>
          <div className="text-sm uppercase tracking-widest text-white/30 hidden md:block">
            Scroll to explore / 04
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {RESUME_DATA.projects.map((project, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl mb-6">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                  <div className="p-4 bg-white text-black rounded-full transform translate-y-4 group-hover:translate-y-0 transition-transform">
                    <ExternalLink size={24} />
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <span className="text-xs font-mono uppercase tracking-widest text-accent mb-2 block">{project.category}</span>
                  <h3 className="text-2xl font-bold uppercase tracking-tight">{project.title}</h3>
                  <p className="text-white/60 mt-2 text-sm max-w-sm line-clamp-2">{project.description}</p>
                </div>
                <div className="hidden lg:flex gap-2">
                  {project.tech.slice(0, 2).map((t, i) => (
                    <span key={i} className="text-[10px] border border-white/20 px-2 py-1 rounded tracking-tighter uppercase opacity-50">{t}</span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Skills = () => {
  const skillCategories = [
    { label: "Frontend", items: RESUME_DATA.skills.web, icon: <Code2 className="text-accent" /> },
    { label: "Mobile", items: RESUME_DATA.skills.mobile, icon: <Smartphone className="text-accent" /> },
    { label: "Data & Backend", items: RESUME_DATA.skills.backend, icon: <Database className="text-accent" /> },
    { label: "Creative & UI", items: RESUME_DATA.skills.design, icon: <Palette className="text-accent" /> },
  ];

  return (
    <section id="skills" className="py-24 border-y border-white/10">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tighter mb-16">Expertise</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((cat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="p-8 border border-white/10 rounded-3xl hover:border-accent transition-colors group"
            >
              <div className="mb-6">{cat.icon}</div>
              <h3 className="text-xl font-bold uppercase mb-6 tracking-tight">{cat.label}</h3>
              <ul className="space-y-3">
                {cat.items.map((item, i) => (
                  <li key={i} className="text-white/50 text-sm flex items-center gap-2 group-hover:text-white transition-colors">
                    <ChevronRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formState.name) newErrors.name = 'Name is required';
    if (!formState.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formState.email)) newErrors.email = 'Email is invalid';
    if (!formState.message) newErrors.message = 'Message is required';
    return newErrors;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsSubmitting(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-4xl md:text-6xl font-display uppercase tracking-tighter mb-8 italic">Let's build<br />something great</h2>
            <p className="text-white/60 mb-12 max-w-md text-lg">
              Currently seeking part-time opportunities and collaborations. I'm always open to discussing new projects and creative ideas.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-accent transition-colors">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/30">Email Me</p>
                  <p className="text-lg">{RESUME_DATA.contact.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center group-hover:border-accent transition-colors">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-white/30">Location</p>
                  <p className="text-lg">{RESUME_DATA.contact.location}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass p-8 md:p-12 rounded-[2.5rem] relative">
            {submitted ? (
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
              >
                <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
                  <ChevronRight className="rotate-[-45deg]" size={40} />
                </div>
                <h3 className="text-2xl font-bold uppercase mb-2">Message Sent!</h3>
                <p className="text-white/60">I'll get back to you as soon as possible.</p>
                <button 
                  onClick={() => setSubmitted(false)}
                  className="mt-8 text-sm uppercase tracking-widest font-bold border-b border-accent pb-1"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="text-xs uppercase tracking-widest text-white/40 mb-2 block">Full Name</label>
                  <input 
                    type="text" 
                    value={formState.name}
                    onChange={e => setFormState({...formState, name: e.target.value})}
                    placeholder="Enter your name"
                    className={`w-full bg-white/5 border ${errors.name ? 'border-red-500' : 'border-white/10'} rounded-xl py-4 px-6 focus:outline-none focus:border-accent transition-colors`}
                  />
                  {errors.name && <p className="text-red-500 text-[10px] mt-1 uppercase">{errors.name}</p>}
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest text-white/40 mb-2 block">Email Address</label>
                  <input 
                    type="email" 
                    value={formState.email}
                    onChange={e => setFormState({...formState, email: e.target.value})}
                    placeholder="example@email.com"
                    className={`w-full bg-white/5 border ${errors.email ? 'border-red-500' : 'border-white/10'} rounded-xl py-4 px-6 focus:outline-none focus:border-accent transition-colors`}
                  />
                  {errors.email && <p className="text-red-500 text-[10px] mt-1 uppercase">{errors.email}</p>}
                </div>
                <div>
                  <label className="text-xs uppercase tracking-widest text-white/40 mb-2 block">Message</label>
                  <textarea 
                    rows={4}
                    value={formState.message}
                    onChange={e => setFormState({...formState, message: e.target.value})}
                    placeholder="Tell me about your project"
                    className={`w-full bg-white/5 border ${errors.message ? 'border-red-500' : 'border-white/10'} rounded-xl py-4 px-6 focus:outline-none focus:border-accent transition-colors resize-none`}
                  />
                  {errors.message && <p className="text-red-500 text-[10px] mt-1 uppercase">{errors.message}</p>}
                </div>
                <button 
                  disabled={isSubmitting}
                  className="w-full bg-white text-black py-5 rounded-xl uppercase font-bold tracking-widest flex items-center justify-center gap-2 hover:bg-accent hover:text-white transition-all disabled:opacity-50"
                >
                  {isSubmitting ? 'Sending...' : (
                    <>
                      Send Message <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-12 border-t border-white/10">
      <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-xl font-display uppercase tracking-tight opacity-50">
          © {new Date().getFullYear()} {RESUME_DATA.name}
        </div>
        <div className="flex gap-8">
          <a href="#" className="hover:text-accent transition-colors"><Github size={20} /></a>
          <a href="#" className="hover:text-accent transition-colors"><Linkedin size={20} /></a>
          <a href="#" className="hover:text-accent transition-colors"><Mail size={20} /></a>
        </div>
        <div className="text-[10px] uppercase tracking-widest text-white/20">
          Design inspired by modern editorial aesthetics
        </div>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <main className="selection:bg-accent selection:text-white">
      <Navbar />
      <Hero />
      
      <section id="about" className="py-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
              >
                <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tighter mb-8">Professional Summary</h2>
                <p className="text-xl md:text-2xl text-white/50 leading-relaxed font-light first-letter:text-5xl first-letter:mr-3 first-letter:float-left first-letter:text-accent">
                  {RESUME_DATA.summary}
                </p>
                
                <div className="mt-12 grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/30 mb-2 flex items-center gap-2">
                       <Calendar size={14} /> Education
                    </p>
                    <p className="font-semibold">{RESUME_DATA.education.degree}</p>
                    <p className="text-sm opacity-50">{RESUME_DATA.education.school}</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-widest text-white/30 mb-2">Location</p>
                    <p className="font-semibold">{RESUME_DATA.contact.location}</p>
                  </div>
                </div>
              </motion.div>
            </div>
            <div className="lg:col-span-5 flex justify-center">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="relative group"
              >
                <div className="absolute inset-0 bg-accent/20 blur-3xl rounded-full scale-110 group-hover:bg-accent/30 transition-all"></div>
                <img 
                  src="https://picsum.photos/seed/profile/500/500" 
                  alt="Profile" 
                  className="w-80 h-80 object-cover rounded-[3rem] relative grayscale hover:grayscale-0 transition-all border border-white/10"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </main>
  );
}
