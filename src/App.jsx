
import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, Torus, OrbitControls } from "@react-three/drei";
import { motion } from "framer-motion";
import {
  Github, Linkedin, Mail, ArrowUpRight, Code2,
  BrainCircuit, Database, Terminal, Sparkles,
  GraduationCap, ExternalLink, Cpu, Globe
} from "lucide-react";
import "./App.css";

const GITHUB = "https://github.com/ss0061808-oss";
const LINKEDIN = "https://www.linkedin.com/in/satyam-sikarwar-76133a2b2/";
const EMAIL = "satyamsingh30390@gmail.com";

function FloatingShape() {
  const group = useRef();

  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.18;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
    }
  });

  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
        <Sphere args={[1.15, 64, 64]} scale={1.15}>
          <MeshDistortMaterial
            color="#7138ff"
            emissive="#301080"
            emissiveIntensity={0.7}
            roughness={0.18}
            metalness={0.75}
            distort={0.38}
            speed={2}
          />
        </Sphere>
        <Torus args={[1.65, 0.018, 16, 120]} rotation={[1.1, 0.3, 0]}>
          <meshStandardMaterial color="#55d6ff" emissive="#168bff" emissiveIntensity={2} />
        </Torus>
        <Torus args={[1.9, 0.012, 16, 120]} rotation={[0.4, 1.2, 0]}>
          <meshStandardMaterial color="#a78bfa" emissive="#7138ff" emissiveIntensity={2} />
        </Torus>
      </Float>
    </group>
  );
}

function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
      <ambientLight intensity={1.5} />
      <pointLight position={[4, 4, 4]} intensity={3} color="#8b5cf6" />
      <pointLight position={[-4, -2, 3]} intensity={2} color="#22d3ee" />
      <Suspense fallback={null}>
        <FloatingShape />
      </Suspense>
      <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
    </Canvas>
  );
}

const skills = [
  { name: "Python", level: "Programming", icon: Terminal },
  { name: "React", level: "Frontend Development", icon: Code2 },
  { name: "JavaScript", level: "Web Development", icon: Globe },
  { name: "Machine Learning", level: "Artificial Intelligence", icon: BrainCircuit },
  { name: "SQL", level: "Database Management", icon: Database },
  { name: "AI Tools", level: "AI Exploration", icon: Sparkles },
  { name: "Backend Development", level: "Application Development", icon: Cpu },
  { name: "Problem Solving", level: "Continuous Learning", icon: Code2 },
];

const projects = [
  {
    number: "01",
    name: "Land Acquisition Prediction",
    category: "AI / Machine Learning",
    description: "A predictive analytics system designed to identify land acquisition projects at risk of delays using project data and machine learning.",
    tags: ["Python", "Machine Learning", "React", "Supabase"],
    status: "SIH26017"
  },
  {
    number: "02",
    name: "GrievanceAI",
    category: "AI / NLP",
    description: "An AI-powered citizen grievance system focused on automatically classifying complaints and identifying relevant departments.",
    tags: ["Python", "TensorFlow", "Scikit-learn", "PHP"],
    status: "AI Project"
  },
  {
    number: "03",
    name: "Agentic AI with Python",
    category: "Artificial Intelligence",
    description: "Exploring AI agents, automation workflows and Python-based tools to build intelligent applications.",
    tags: ["Python", "Agentic AI", "Automation"],
    status: "Learning & Building"
  }
];

function App() {
  return (
    <div className="portfolio">
      <div className="background-glow glow-one" />
      <div className="background-glow glow-two" />

      <nav className="navbar">
        <a href="#home" className="logo">S<span>.</span></a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk <ArrowUpRight size={16} />
        </a>
      </nav>

      <main>
        <section className="hero" id="home">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          >
            <div className="availability">
              <span className="status-dot" />
              AI Enthusiast · Open to Opportunities
            </div>

            <p className="intro">HELLO, I'M</p>

            <h1>Satyam<br /><span>Singh.</span></h1>

            <h2>AI/ML Developer <span>·</span> Python Developer</h2>

            <p className="hero-description">
              I explore Artificial Intelligence, build intelligent
              applications and create modern digital experiences.
              Turning ideas into technology that makes a difference.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore My Work <ArrowUpRight size={18} />
              </a>
              <a href="#contact" className="secondary-button">
                <Mail size={17} /> Contact Me
              </a>
            </div>

            <div className="social-links">
              <a href={GITHUB} target="_blank" rel="noreferrer" aria-label="GitHub"><Github /></a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin /></a>
              <a href={`mailto:${EMAIL}`} aria-label="Email"><Mail /></a>
            </div>
          </motion.div>

          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2 }}
          >
            <div className="visual-label label-top">
              <Code2 size={16} /> Creative AI Developer
            </div>
            <Scene />
            <div className="visual-label label-bottom">
              <span className="status-dot" /> Building with Intelligence
            </div>
          </motion.div>

          <div className="scroll-indicator">
            <span /> SCROLL TO EXPLORE
          </div>
        </section>

        <section className="about-section section" id="about">
          <p className="section-tag">01 / ABOUT ME</p>
          <h2>Curious mind. <span>Creative developer.</span></h2>

          <p className="section-description">
            I'm Satyam Singh, a third-year B.Tech student specializing
            in Artificial Intelligence and Machine Learning. I enjoy
            exploring AI tools, learning new technologies and building
            practical software solutions.
          </p>

          <div className="education-card">
            <div className="education-icon"><GraduationCap size={27} /></div>
            <div>
              <p className="card-label">EDUCATION</p>
              <h3>B.Tech - Artificial Intelligence & Machine Learning</h3>
              <p>Shri Rama Krishna College of Engineering Science and Management</p>
              <span>3rd Year</span>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <p className="section-tag">02 / MY EXPERTISE</p>
          <h2 className="section-heading">Skills & <span>Technologies</span></h2>
          <p className="section-description">
            Technologies I work with and continuously explore.
          </p>

          <div className="skills-grid">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <motion.div
                  className="skill-card"
                  key={skill.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.07 }}
                  whileHover={{ y: -7 }}
                >
                  <Icon size={27} />
                  <h3>{skill.name}</h3>
                  <p>{skill.level}</p>
                </motion.div>
              );
            })}
          </div>
        </section>

        <section className="section" id="projects">
          <p className="section-tag">03 / SELECTED WORK</p>
          <h2 className="section-heading">Projects that <span>define my journey.</span></h2>
          <p className="section-description">
            A selection of projects and experiments from my development journey.
          </p>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.article
                className="project-card"
                key={project.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                whileHover={{ y: -8 }}
              >
                <div className="project-top">
                  <span>{project.number}</span>
                  <ArrowUpRight size={22} />
                </div>
                <p className="project-category">{project.category}</p>
                <h3>{project.name}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map(tag => <span key={tag}>{tag}</span>)}
                </div>
                <div className="project-footer">
                  <span>{project.status}</span>
                  <a href={GITHUB} target="_blank" rel="noreferrer">
                    GitHub <ExternalLink size={14} />
                  </a>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="contact-section section" id="contact">
          <p className="section-tag">04 / CONTACT</p>
          <h2>Have an idea? <span>Let's connect.</span></h2>
          <p className="section-description">
            Interested in technology, AI projects or collaboration?
            Feel free to reach out.
          </p>

          <div className="contact-actions">
            <a href={`mailto:${EMAIL}`} className="primary-button">
              <Mail size={18} /> Send Me an Email
            </a>
            <a href={LINKEDIN} target="_blank" rel="noreferrer" className="secondary-button">
              <Linkedin size={18} /> LinkedIn
            </a>
          </div>

          <div className="contact-email">{EMAIL}</div>
        </section>
      </main>

      <footer>
        <a href="#home" className="logo">S<span>.</span></a>
        <p>© 2026 Satyam Singh · Designed with React & Three.js</p>
        <div className="footer-socials">
          <a href={GITHUB} target="_blank" rel="noreferrer"><Github size={18} /></a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={18} /></a>
        </div>
      </footer>
    </div>
  );
}

export default App;
