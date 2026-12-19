
import { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  Sphere,
  Torus,
} from "@react-three/drei";
import { motion } from "framer-motion";
import {
  Github, Linkedin, Mail, ArrowUpRight, Code2,
  BrainCircuit, Database, Terminal, Sparkles,
  GraduationCap, ExternalLink, Cpu, Globe,
  Video, Play, Clapperboard, Quote, Instagram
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
      group.current.rotation.x =
        Math.sin(state.clock.elapsedTime * 0.3) * 0.15;
    }
  });

  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1.2}>
        <Sphere args={[1.15, 64, 64]} scale={1.15}>
          <MeshDistortMaterial
            color="#D6B77A"
            emissive="#8C642B"
            emissiveIntensity={0.45}
            roughness={0.2}
            metalness={0.85}
            distort={0.38}
            speed={2}
          />
        </Sphere>

        <Torus args={[1.65, 0.018, 16, 120]} rotation={[1.1, 0.3, 0]}>
          <meshStandardMaterial
            color="#F2D69A"
            emissive="#B58A43"
            emissiveIntensity={1.5}
          />
        </Torus>

        <Torus args={[1.9, 0.012, 16, 120]} rotation={[0.4, 1.2, 0]}>
          <meshStandardMaterial
            color="#C49A55"
            emissive="#8C642B"
            emissiveIntensity={1.5}
          />
        </Torus>
      </Float>
    </group>
  );
}

function Scene() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
      <ambientLight intensity={1.5} />
      <pointLight position={[4, 4, 4]} intensity={3} color="#F5D18A" />
      <pointLight position={[-4, -2, 3]} intensity={2} color="#A87832" />
      <Suspense fallback={null}>
        <FloatingShape />
      </Suspense>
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
  { name: "CapCut", level: "Video Editing", icon: Video },
];

const projects = [
  {
    number: "01",
    name: "Land Acquisition Prediction",
    category: "AI / Machine Learning",
    description: "A predictive analytics system designed to identify land acquisition projects at risk of delays.",
    tags: ["Python", "Machine Learning", "React", "Supabase"],
    status: "SIH26017"
  },
  {
    number: "02",
    name: "GrievanceAI",
    category: "AI / NLP",
    description: "An AI-powered citizen grievance system focused on automatically classifying complaints.",
    tags: ["Python", "TensorFlow", "Scikit-learn", "PHP"],
    status: "AI Project"
  },
  {
    number: "03",
    name: "Agentic AI with Python",
    category: "Artificial Intelligence",
    description: "Exploring AI agents, automation workflows and Python-based intelligent applications.",
    tags: ["Python", "Agentic AI", "Automation"],
    status: "Learning & Building"
  }
];

const editingWork = [
  {
    number: "01",
    title: "Reels & Shorts",
    type: "SHORT-FORM CONTENT",
    icon: Play,
    description: "Short-form video editing, engaging cuts and social media storytelling."
  },
  {
    number: "02",
    title: "Cinematic Edits",
    type: "VISUAL STORYTELLING",
    icon: Clapperboard,
    description: "Creative transitions, cinematic visuals and mood-based editing."
  },
  {
    number: "03",
    title: "Creative Projects",
    type: "VIDEO EXPERIMENTS",
    icon: Sparkles,
    description: "Experimenting with creative concepts, effects and editing styles."
  }
];

const thoughts = [
  {
    number: "01",
    title: "VISION",
    quote: "Don't just dream about success. Build something that makes it real."
  },
  {
    number: "02",
    title: "DISCIPLINE",
    quote: "Motivation starts the journey. Discipline takes you further."
  },
  {
    number: "03",
    title: "GROWTH",
    quote: "Your only competition should be the person you were yesterday."
  },
  {
    number: "04",
    title: "IDENTITY",
    quote: "Let your work speak louder than your words."
  }
];

function Reveal({ children, delay = 0, className = "" }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, delay }}
    >
      {children}
    </motion.div>
  );
}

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
          <a href="#creative">Creative Studio</a>
          <a href="#philosophy">Philosophy</a>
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
              AI Enthusiast · Creative Mind · Open to Opportunities
            </div>

            <p className="intro">HELLO, I'M</p>

            <h1>Satyam<br /><span>Singh.</span></h1>

            <h2>
              Developer <span>·</span> Video Editor <span>·</span> Creator
            </h2>

            <p className="hero-description">
              I build intelligent applications, create visual stories
              through video editing and explore ideas that turn into
              meaningful digital experiences.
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
  <img
    src="/portfolio-character.png"
    alt="3D Cartoon Developer Character"
    className="hero-character"
  />
</motion.div>


          <div className="scroll-indicator">
            <span /> SCROLL TO EXPLORE
          </div>
        </section>

        <section className="section about-section" id="about">
          <Reveal>
            <p className="section-tag">01 / ABOUT ME</p>
            <h2>Curious mind. <span>Creative soul.</span></h2>
            <p className="section-description">
              I'm Satyam Singh, a B.Tech student specializing in
              Artificial Intelligence and Machine Learning. I enjoy
              building practical software solutions, exploring emerging
              technologies and expressing creativity through video editing.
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
          </Reveal>
        </section>

        <section className="section" id="skills">
          <Reveal>
            <p className="section-tag">02 / MY EXPERTISE</p>
            <h2 className="section-heading">Skills & <span>Technologies</span></h2>
            <p className="section-description">
              Technologies and creative skills I work with and continuously explore.
            </p>
          </Reveal>

          <div className="skills-grid">
            {skills.map((skill, index) => {
              const Icon = skill.icon;
              return (
                <motion.div
                  className="skill-card"
                  key={skill.name}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.07 }}
                  whileHover={{ y: -9, rotateX: 5, rotateY: -5 }}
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
          <Reveal>
            <p className="section-tag">03 / SELECTED WORK</p>
            <h2 className="section-heading">Projects that <span>define my journey.</span></h2>
            <p className="section-description">
              A selection of projects and experiments from my development journey.
            </p>
          </Reveal>

          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.article
                className="project-card"
                key={project.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.12 }}
                whileHover={{ y: -9, rotateX: 2 }}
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

        <section className="section creative-section" id="creative">
          <Reveal>
            <p className="section-tag">04 / CREATIVE STUDIO</p>
            <h2 className="section-heading">Stories through <span>every frame.</span></h2>
            <p className="section-description">
              Beyond code, I enjoy creating visual experiences through
              video editing, creative cuts and storytelling.
            </p>
          </Reveal>

          <div className="editing-grid">
            {editingWork.map((work, index) => {
              const Icon = work.icon;
              return (
                <motion.article
                  className="editing-card"
                  key={work.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                  whileHover={{ y: -10, rotateX: 4 }}
                >
                  <div className="editing-visual">
                    <Icon size={42} />
                    <span>{work.number}</span>
                    <div className="editing-play"><Play size={19} fill="currentColor" /></div>
                  </div>
                  <p className="project-category">{work.type}</p>
                  <h3>{work.title}</h3>
                  <p className="project-description">{work.description}</p>
                  <span className="editing-tool">CAPCUT · VIDEO EDITING</span>
                </motion.article>
              );
            })}
          </div>

          <p className="creative-note">
            <Video size={16} /> My editing portfolio will grow with every new creation.
          </p>
        </section>

        <section className="section philosophy-section" id="philosophy">
          <Reveal>
            <p className="section-tag">05 / MY PHILOSOPHY</p>
            <h2 className="section-heading">A mindset that <span>moves me forward.</span></h2>
            <p className="section-description">
              Thoughts and principles that inspire my journey.
            </p>
          </Reveal>

          <div className="thoughts-grid">
            {thoughts.map((thought, index) => (
              <Reveal key={thought.number} delay={index * 0.08}>
                <article className="thought-card">
                  <div className="thought-top">
                    <Quote size={23} />
                    <span>{thought.number}</span>
                  </div>
                  <p className="thought-title">{thought.title}</p>
                  <h3>"{thought.quote}"</h3>
                </article>
              </Reveal>
            ))}
          </div>

          <div className="philosophy-ending">
            THINK DIFFERENT. <span>BUILD BETTER.</span>
          </div>
        </section>

        <section className="section achievements-section">
          <Reveal>
            <p className="section-tag">06 / THE JOURNEY</p>
            <h2 className="section-heading">Always learning. <span>Always building.</span></h2>
            <p className="section-description">
              Exploring technology, developing new skills and turning
              ideas into practical experiences.
            </p>
          </Reveal>
        </section>

        <section className="contact-section section" id="contact">
          <Reveal>
            <p className="section-tag">07 / CONTACT</p>
            <h2>Have an idea? <span>Let's connect.</span></h2>
            <p className="section-description">
              Interested in technology, AI projects, video editing
              or collaboration? Feel free to reach out.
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
          </Reveal>
        </section>
      </main>

      <footer>
        <a href="#home" className="logo">S<span>.</span></a>
        <p>© 2026 Satyam Singh · Designed with React & Three.js</p>
        <div className="footer-socials">
          <a href={GITHUB} target="_blank" rel="noreferrer"><Github size={18} /></a>
          <a href={LINKEDIN} target="_blank" rel="noreferrer"><Linkedin size={18} /></a>
          <a href={`mailto:${EMAIL}`}><Mail size={18} /></a>
        </div>
      </footer>
    </div>
  );
}

export default App;
