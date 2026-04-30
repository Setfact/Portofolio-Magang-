import React from 'react';
import { motion } from 'motion/react';
import { 
  Network, 
  Server, 
  Terminal, 
  Cpu, 
  Github, 
  Linkedin, 
  Mail, 
  FileText, 
  ExternalLink,
  ChevronRight,
  Code2,
  Settings,
  Database,
  Cloud
} from 'lucide-react';

// --- Types ---
interface Project {
  title: string;
  description: string;
  tags: string[];
  link: string;
}

interface SkillCategory {
  title: string;
  icon: React.ReactNode;
  skills: string[];
}

interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
}

// --- Data ---
const PROJECTS: Project[] = [
  {
    title: "Enterprise Network Refresh",
    description: "Designed and implemented a full network infrastructure overhaul for a mid-sized enterprise, improving uptime by 99.9%.",
    tags: ["Cisco", "OSPF", "BGP", "VLANs"],
    link: "#"
  },
  {
    title: "Automated Cloud Provisioning",
    description: "Developed Ansible playbooks to automate the setup of high-availability Linux clusters on AWS.",
    tags: ["Ansible", "Terraform", "AWS", "Python"],
    link: "#"
  },
  {
    title: "CI/CD Pipeline Optimization",
    description: "Built a robust Jenkins pipeline that reduced deployment time by 60% and automated security scanning.",
    tags: ["Jenkins", "Docker", "Snyk", "Bash"],
    link: "#"
  }
];

const SKILLS: SkillCategory[] = [
  {
    title: "Networking",
    icon: <Network className="w-5 h-5" />,
    skills: ["Mikrotik", "Cisco CCNA", "TCP/IP", "VPN", "BGP/OSPF"]
  },
  {
    title: "SysAdmin",
    icon: <Server className="w-5 h-5" />,
    skills: ["Linux (Ubuntu/CentOS)", "LDAP", "Nginx", "Virtualization", "Security Hardening"]
  },
  {
    title: "DevOps",
    icon: <Cloud className="w-5 h-5" />,
    skills: ["Docker", "Kubernetes", "CI/CD", "Prometheus", "Grafana"]
  },
  {
    title: "Automation",
    icon: <Terminal className="w-5 h-5" />,
    skills: ["Ansible", "Python", "Bash Scripting", "Infrastructure as Code"]
  }
];

const EXPERIENCES: Experience[] = [
  {
    role: "Senior SysAdmin & DevOps Engineer",
    company: "TechNova Solutions",
    period: "2022 - Present",
    description: "Leading the infrastructure team to modernize legacy systems into containerized environments."
  },
  {
    role: "Network Engineer Intern",
    company: "Global Connect Services",
    period: "2021 - 2022",
    description: "Maintained ISP-grade routing equipment and supported client network deployments."
  }
];

// --- Components ---

const Nav = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-md border-b border-soft-accent/20">
    <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
      <div className="text-primary font-heading font-bold text-xl tracking-tight">CALVIN.</div>
      <div className="hidden md:flex gap-8 text-sm font-medium text-secondary">
        <a href="#about" className="hover:text-primary transition-colors hover:cursor-pointer transition-colors duration-200">About</a>
        <a href="#skills" className="hover:text-primary transition-colors hover:cursor-pointer transition-colors duration-200">Skills</a>
        <a href="#projects" className="hover:text-primary transition-colors hover:cursor-pointer transition-colors duration-200">Projects</a>
        <a href="#contact" className="hover:text-primary transition-colors hover:cursor-pointer transition-colors duration-200">Contact</a>
      </div>
    </div>
  </nav>
);

const SectionHeading = ({ children, subtitle }: { children: React.ReactNode, subtitle?: string }) => (
  <div className="mb-12">
    <h2 className="text-3xl md:text-4xl text-primary mb-2 line-height-tight">{children}</h2>
    {subtitle && <p className="text-secondary max-w-2xl text-lg leading-relaxed">{subtitle}</p>}
    <div className="w-12 h-1 bg-accent mt-4 rounded-full" />
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen selection:bg-soft-accent selection:text-primary">
      <Nav />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 gradient-soft overflow-hidden">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-soft-accent text-primary text-xs font-bold rounded-full mb-6 tracking-widest uppercase">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent"></span>
              </span>
              Available for Work
            </div>
            <h1 className="text-5xl md:text-7xl text-primary mb-4 leading-tight">
              Calvin <br />
              <span className="text-secondary">Umboh</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-600 mb-8 max-w-lg font-light leading-relaxed">
              Network Engineer | DevOps Specialist | SysAdmin. <br />
              Building resilient, automated, and scalable digital foundations.
            </p>
            <div className="flex flex-wrap gap-4">
              <a 
                href="#projects" 
                className="bg-secondary hover:bg-primary text-white px-8 py-3.5 rounded-xl font-semibold transition-all shadow-lg shadow-secondary/20 flex items-center gap-2"
              >
                View Projects <ChevronRight className="w-4 h-4" />
              </a>
              <button 
                className="bg-white hover:bg-bg-soft text-primary border border-soft-accent px-8 py-3.5 rounded-xl font-semibold transition-all flex items-center gap-2 cursor-pointer"
              >
                Download CV <FileText className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
          
          <motion.div 
            className="relative hidden md:flex items-center justify-center"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {/* Minimalist Square Profile Section (Large & Animated) */}
            <motion.div 
              className="relative"
              animate={{ y: [0, -12, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            >
              {/* Main White Frame Container with Pop-out 3D Shadow */}
              <div className="w-[440px] h-[440px] bg-white p-2 rounded-[2.5rem] shadow-[0_35px_60px_-15px_rgba(0,119,182,0.4)] border border-slate-100 relative z-10 overflow-hidden">
                <img 
                  src="/profile.png" 
                  alt="Calvin Umboh" 
                  className="w-full h-full object-cover rounded-[2rem] scale-[1.25] origin-bottom"
                />
              </div>
              
              {/* Subtle Decorative Elements */}
              <div className="absolute -top-6 -left-6 w-20 h-20 border-t-4 border-l-4 border-accent/20 rounded-tl-3xl" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Me Section */}
      <section id="about" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <SectionHeading subtitle="Bridging the gap between code and infrastructure.">
            About Me
          </SectionHeading>
          <div className="grid md:grid-cols-2 gap-12 items-start">
            <p className="text-lg text-slate-600 leading-relaxed max-w-xl">
              I am a results-oriented IT professional with a deep passion for designing robust network architectures 
              and optimizing system performance. With experience across both hardware and software layers, 
              I specialize in bridging the gap between traditional networking and modern cloud-native automation. 
              Efficiency, security, and scalability are the core tenets of my work.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {['Linux Systems', 'Network Security', 'Infrastructure as Code', 'Monitoring & Logging'].map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-bg-soft/50 rounded-xl border border-soft-accent/30 hover:border-accent transition-colors duration-300">
                  <div className="w-2 h-2 bg-accent rounded-full" />
                  <span className="font-semibold text-primary">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 px-6 bg-bg-soft/20">
        <div className="max-w-6xl mx-auto">
          <SectionHeading subtitle="A comprehensive technical toolkit for modern infrastructure.">
            Technical Arsenal
          </SectionHeading>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SKILLS.map((cat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="glass-card p-6 rounded-2xl"
              >
                <div className="w-10 h-10 bg-soft-accent flex items-center justify-center rounded-xl text-primary mb-4">
                  {cat.icon}
                </div>
                <h3 className="text-xl mb-4 text-primary tracking-tight">{cat.title}</h3>
                <ul className="space-y-2">
                  {cat.skills.map((skill, j) => (
                    <li key={j} className="flex items-center gap-2 text-sm text-slate-600">
                      <ChevronRight className="w-3 h-3 text-accent shrink-0" />
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">
          <SectionHeading subtitle="Selected case studies highlighting my technical contributions.">
            Featured Projects
          </SectionHeading>
          <div className="grid md:grid-cols-3 gap-8">
            {PROJECTS.map((project, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="glass-card flex flex-col rounded-2xl group overflow-hidden"
              >
                <div className="h-48 bg-gradient-to-br from-secondary to-accent flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-primary/10 group-hover:bg-transparent transition-colors duration-500" />
                  <div className="text-white opacity-20 transform group-hover:scale-110 transition-transform duration-500 z-0">
                    {i === 0 ? <Network size={80} /> : i === 1 ? <Settings size={80} /> : <Code2 size={80} />}
                  </div>
                  <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-black/20 to-transparent">
                     <span className="text-white font-bold text-xs tracking-widest uppercase">P-0{i+1}</span>
                  </div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl mb-3 text-primary tracking-tight">{project.title}</h3>
                  <p className="text-slate-600 text-sm mb-6 flex-1 italic leading-relaxed">
                    "{project.description}"
                  </p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-bold tracking-widest uppercase bg-bg-soft text-secondary px-2.5 py-1 rounded-md border border-soft-accent/30">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <a 
                    href={project.link} 
                    className="inline-flex items-center gap-2 text-sm font-bold text-accent hover:text-primary transition-colors mt-auto"
                  >
                    View Project Details <ExternalLink size={14} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="py-24 px-6 gradient-soft">
        <div className="max-w-6xl mx-auto">
          <SectionHeading subtitle="My professional journey and certifications.">
            Experience & Journey
          </SectionHeading>
          <div className="space-y-12 max-w-3xl">
            {EXPERIENCES.map((exp, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex gap-6 md:gap-12 relative"
              >
                <div className="hidden md:flex flex-col items-center">
                  <div className="w-4 h-4 bg-accent rounded-full z-10 shadow-sm shadow-accent/50" />
                  {i !== EXPERIENCES.length - 1 && <div className="w-0.5 h-full bg-soft-accent mt-2" />}
                </div>
                <div className="relative">
                  <span className="text-accent font-bold text-sm tracking-widest uppercase">{exp.period}</span>
                  <h3 className="text-2xl text-primary mt-1 mb-1 tracking-tight">{exp.role}</h3>
                  <p className="text-secondary font-medium mb-4 block underline decoration-soft-accent decoration-2 underline-offset-4">{exp.company}</p>
                  <p className="text-slate-600 leading-relaxed font-light">{exp.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 px-6 bg-primary text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-3xl -mr-48 -mt-48" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl -ml-48 -mb-48" />
        
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-6xl mb-6 tracking-tight">Let’s build something together.</h2>
            <p className="text-soft-accent text-lg mb-12 max-w-2xl mx-auto font-light leading-relaxed">
              Whether you have a question or just want to discuss high-availability infrastructure, 
              my inbox is always open.
            </p>
            
            <div className="flex flex-wrap justify-center gap-6 mb-12">
              <a href="mailto:hello@arunika.dev" className="flex items-center gap-3 bg-white/10 hover:bg-white/20 transition-colors px-6 py-4 rounded-2xl border border-white/10 group">
                <Mail className="w-6 h-6 text-soft-accent group-hover:scale-110 transition-transform" />
                <span className="font-semibold">Email Me</span>
              </a>
              <a href="#" className="flex items-center gap-3 bg-white/10 hover:bg-white/20 transition-colors px-6 py-4 rounded-2xl border border-white/10 group">
                <Linkedin className="w-6 h-6 text-soft-accent group-hover:scale-110 transition-transform" />
                <span className="font-semibold">LinkedIn</span>
              </a>
              <a href="#" className="flex items-center gap-3 bg-white/10 hover:bg-white/20 transition-colors px-6 py-4 rounded-2xl border border-white/10 group">
                <Github className="w-6 h-6 text-soft-accent group-hover:scale-110 transition-transform" />
                <span className="font-semibold">GitHub</span>
              </a>
            </div>
            
            <button className="bg-accent hover:bg-soft-accent text-primary px-10 py-5 rounded-2xl font-bold transition-all text-lg shadow-xl shadow-accent/20 cursor-pointer">
              Send Message
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 bg-[#02022D] text-white/50 border-t border-white/5 font-light">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="font-heading font-bold text-white text-lg tracking-tight">CALVIN.</div>
          <div className="text-sm">
            © {new Date().getFullYear()} Calvin Umboh. Built with precision and passion.
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors"><Github size={20} /></a>
            <a href="#" className="hover:text-white transition-colors"><Linkedin size={20} /></a>
            <a href="#" className="hover:text-white transition-colors"><Mail size={20} /></a>
          </div>
        </div>
      </footer>
    </div>
  );
}
