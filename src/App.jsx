import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import React from "react";
import "./App.css";
import Arcade from "./components/Arcade";

const skills = [
  "C",
  "C++",
  "Java",
  "Python",
  "JavaScript",
  "React",
  "Tailwind CSS",
  "HTML",
  "CSS",
  "Kotlin",
  "Firebase",
  "MySQL",
  "Appwrite",
  "Data Analysis",
  "EDA",
  "Feature Engineering",
  "DSA"
];

const websites = [
  {
    number: "01",
    name: "Rental Platform",
    category: "WEB DEVELOPMENT",
    description:
      "A rental-focused digital experience designed to simplify property discovery and create a seamless browsing journey.",
    stack: ["React", "Tailwind CSS"],
    type: "rental",
    year: "2024"
  },
  {
    number: "02",
    name: "Personal Portfolio",
    category: "PERSONAL BRANDING",
    description:
      "A modern portfolio experience built to communicate technical ability, design thinking and creative direction.",
    stack: ["React", "CSS"],
    type: "portfolio",
    year: "2024"
  },
  {
    number: "03",
    name: "Recipe Discovery",
    category: "WEB APPLICATION",
    description:
      "An intuitive recipe browsing experience focused on content discovery and usability.",
    stack: ["HTML", "CSS", "JavaScript"],
    type: "recipe",
    year: "2024"
  },
  {
    number: "04",
    name: "Furniture Studio",
    category: "E-COMMERCE",
    description:
      "A refined digital storefront concept presenting furniture through an organized visual interface.",
    stack: ["React", "Tailwind CSS"],
    type: "furniture",
    year: "2025"
  },
  {
    number: "05",
    name: "Kanvas",
    category: "PRODUCTIVITY / SAAS",
    description:
      "A Kanban-style project management platform designed around agile workflows and team productivity.",
    stack: ["React", "Tailwind CSS"],
    type: "kanvas",
    year: "2025"
  }
];

const apps = [
  {
    number: "01",
    name: "Hospital Scheduling App",
    platform: "ANDROID APPLICATION",
    description:
      "A hospital scheduling application developed to support appointment organization and structured healthcare workflows.",
    stack: ["Kotlin", "Firebase", "Android Studio"]
  },
  {
    number: "02",
    name: "Fitness App",
    platform: "ANDROID APPLICATION",
    description:
      "A mobile fitness application exploring digital workout experiences and structured fitness management.",
    stack: ["Java", "MySQL", "PHP", "Android Studio"]
  },
  {
    number: "03",
    name: "Food Delivery App",
    platform: "CROSS-PLATFORM MOBILE",
    description:
      "A cross-platform food delivery application built with a modern mobile development stack and backend integration.",
    stack: ["React Native", "Appwrite"]
  }
];


const reveal = {
  hidden: {
    opacity: 0,
    y: 45
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

function Reveal({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      className={className}
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

function Stagger({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.15 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.12
          }
        }
      }}
    >
      {children}
    </motion.div>
  );
}

function StaggerItem({ children, className = "" }) {
  return (
    <motion.div
      className={className}
      variants={reveal}
    >
      {children}
    </motion.div>
  );
}

function Arrow({ diagonal = false }) {
  return <span>{diagonal ? "↗" : "→"}</span>;
}

function SectionLabel({ number, children }) {
  return (
    <div className="section-label">
      <span>{number}</span>
      <span className="label-line" />
      <span>{children}</span>
    </div>
  );
}

function HeroArtwork() {
  return (
    <svg
      className="hero-artwork"
      viewBox="0 0 1440 850"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="heroBg" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#a8c1c1" />
          <stop offset=".48" stopColor="#e3eeee" />
          <stop offset="1" stopColor="#789494" />
        </linearGradient>

        <linearGradient id="silver" x1="0" y1="0" x2=".8" y2="1">
          <stop stopColor="#faffff" />
          <stop offset=".35" stopColor="#b9cdcd" />
          <stop offset=".6" stopColor="#829b9b" />
          <stop offset=".82" stopColor="#f3ffff" />
          <stop offset="1" stopColor="#9bb2b2" />
        </linearGradient>

        <linearGradient id="deepMetal" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#d9e9e8" />
          <stop offset=".35" stopColor="#355b59" />
          <stop offset=".75" stopColor="#153837" />
          <stop offset="1" stopColor="#91aead" />
        </linearGradient>

        <filter id="softBlur">
          <feGaussianBlur stdDeviation="35" />
        </filter>

        <clipPath id="heroClip">
          <rect width="1440" height="850" rx="30" />
        </clipPath>
      </defs>

      <g clipPath="url(#heroClip)">
        <rect width="1440" height="850" fill="url(#heroBg)" />

        <ellipse
          cx="1080"
          cy="130"
          rx="460"
          ry="190"
          fill="white"
          opacity=".55"
          filter="url(#softBlur)"
        />

        <ellipse
          cx="160"
          cy="680"
          rx="420"
          ry="260"
          fill="#254a46"
          opacity=".45"
          filter="url(#softBlur)"
        />

        <path
          d="M-100 410 C180 340 290 405 510 455 C750 510 940 390 1130 240 C1270 130 1400 110 1550 70 L1550 480 C1290 520 1120 680 900 650 C590 610 250 520 -100 590Z"
          fill="url(#silver)"
        />

        <path
          d="M-100 545 C170 430 320 490 540 550 C800 625 1000 470 1160 345 C1300 235 1400 220 1550 195"
          stroke="#f8ffff"
          strokeWidth="8"
          fill="none"
          opacity=".85"
        />

        <path
          d="M-100 665 C140 560 330 595 530 680 C750 780 900 810 1080 650 C1250 490 1360 460 1550 410 L1550 900 L-100 900Z"
          fill="url(#deepMetal)"
        />

        <path
          d="M-100 650 C140 540 330 585 530 670 C750 770 900 800 1080 640 C1250 480 1360 450 1550 400"
          stroke="#f1ffff"
          strokeWidth="12"
          fill="none"
        />

        <path
          d="M-100 685 C140 570 330 620 530 705 C750 805 910 830 1090 670 C1260 510 1380 475 1550 435"
          stroke="#1b4140"
          strokeWidth="5"
          fill="none"
        />

        <path
          d="M760 830 C960 780 1030 670 1140 480 C1250 300 1370 235 1530 205"
          stroke="#183b3a"
          strokeWidth="19"
          fill="none"
        />

        <path
          d="M760 830 C960 780 1030 670 1140 480 C1250 300 1370 235 1530 205"
          stroke="#e6ffff"
          strokeWidth="4"
          fill="none"
        />

        <g opacity=".85" fill="#638c58">
          <path d="M1240 850 Q1230 730 1270 600 Q1320 650 1240 850Z" />
          <path d="M1280 850 Q1300 700 1390 620 Q1400 720 1280 850Z" />
          <path d="M1250 850 Q1170 760 1110 755 Q1150 850 1250 850Z" />
          <path d="M1300 850 Q1350 730 1440 705 Q1410 810 1300 850Z" />
        </g>
      </g>
    </svg>
  );
}

function Navigation() {
  return (
    <nav className="navbar">
      <a href="#home" className="brand">
        <span className="brand-mark">◒</span>
        <span>
          DEV<span className="brand-light">/PORTFOLIO</span>
        </span>
      </a>

      <div className="nav-links">
        <a href="#about">About</a>
        <a href="#journey">Journey</a>
        <a href="#work">Projects</a>
        <a href="#contact">Contact</a>
      </div>

      <a className="nav-cta" href="#contact">
        Let's connect <Arrow diagonal />
      </a>
    </nav>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
<motion.div
  className="hero-art-wrapper"
  animate={{
    scale: [1, 1.035, 1],
    y: [0, -8, 0]
  }}
  transition={{
    duration: 12,
    repeat: Infinity,
    ease: "easeInOut"
  }}
>
  <HeroArtwork />
</motion.div>      <div className="hero-shade" />
      <Navigation />

      <div className="hero-content">
        <div className="hero-eyebrow">
          <span className="status-dot" />
          SOFTWARE DEVELOPER · CREATIVE PROBLEM SOLVER
        </div>

        <h1>
          Choose your
          <br />
          software engineer
          <br />
          <span>wisely.</span>
        </h1>

        <p>
          From writing my first lines of code to engineering
          digital experiences — a journey driven by curiosity,
          creativity and the desire to build meaningful things.
        </p>

        <a className="hero-button" href="#work">
          EXPLORE MY WORK <Arrow diagonal />
        </a>

        <div className="hero-index">
          <span>01 / 03</span>
          <span className="index-line" />
          <span>INDEPENDENT THINKING. INTENTIONAL ENGINEERING.</span>
        </div>
      </div>

      <div className="hero-bottom-left">
        <span>BASED IN KUWAIT</span>
        <span className="bottom-separator" />
        <span>AVAILABLE FOR OPPORTUNITIES</span>
      </div>

      <a className="scroll-indicator" href="#about">
        SCROLL TO DISCOVER <span>↓</span>
      </a>
    </section>
  );
}

function About() {
  return (
    <section className="about section" id="about">
      <div className="about-grid">
        <div>
          <SectionLabel number="01">A LITTLE ABOUT ME</SectionLabel>

          <h2 className="section-heading">
            Curiosity became
            <br />
            <span className="serif">my foundation.</span>
          </h2>
        </div>

        <div className="about-copy">
          <p className="about-lead">
            I'm a developer who believes that great technology
            begins with a willingness to explore, experiment
            and continuously improve.
          </p>

          <p>
            My journey has taken me through programming
            fundamentals, data-driven thinking, artificial
            intelligence and full-stack development.
          </p>

          <p>
            Today, I bring together technical curiosity and an
            appreciation for thoughtful design to create digital
            experiences that are both useful and engaging.
          </p>

          <a href="#journey" className="text-link">
            DISCOVER MY JOURNEY <Arrow />
          </a>
        </div>
      </div>

      <div className="about-stats">
        <div className="stat">
          <strong>05</strong>
          <span>WEBSITES DEPLOYED</span>
        </div>

        <div className="stat">
          <strong>03</strong>
          <span>APPLICATIONS BUILT</span>
        </div>

        <div className="stat">
          <strong>17+</strong>
          <span>TECHNOLOGIES EXPLORED</span>
        </div>

        <div className="stat">
          <strong>03</strong>
          <span>YEARS OF GROWTH</span>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ year, title, children, tags, number }) {
  return (
<Reveal className="timeline-item">      <div className="timeline-year">
        <span>{number}</span>
        <strong>{year}</strong>
      </div>

      <div className="timeline-marker">
        <span />
      </div>

      <div className="timeline-content">
        <h3>{title}</h3>

        <div className="timeline-description">
          {children}
        </div>

        <div className="tag-list">
          {tags.map(tag => (
            <span key={tag}>{tag}</span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

function Journey() {
  return (
    <section className="journey section" id="journey">
      <div className="journey-header">
        <div>
          <SectionLabel number="02">THE EVOLUTION</SectionLabel>

          <h2 className="section-heading">
            Built through
            <br />
            <span className="serif">experience.</span>
          </h2>
        </div>

        <p className="journey-intro">
          Every year introduced a new challenge, a new technology
          and a new perspective. Here's how the journey unfolded.
        </p>
      </div>

      <div className="timeline">
        <TimelineItem
          number="01"
          year="2022"
          title="The foundations of programming."
          tags={["C", "C++", "Java", "DSA"]}
        >
          <p>
            Every developer starts somewhere. Mine began with
            learning how to think computationally and understand
            the fundamentals behind software.
          </p>

          <p>
            I started coding from scratch with C, C++ and Java,
            strengthening my understanding of programming logic,
            problem-solving and core data structures and algorithms.
          </p>

          <p>
            This stage gave me the foundation to approach complex
            problems with structure, patience and logical thinking.
          </p>
        </TimelineItem>

        <TimelineItem
          number="02"
          year="EARLY 2023"
          title="From code to intelligent systems."
          tags={["Python", "AI / ML", "EDA", "Feature Engineering"]}
        >
          <p>
            My curiosity expanded beyond traditional programming
            when generative AI began gaining widespread attention.
            It introduced an entirely new dimension to what
            technology could accomplish.
          </p>

          <p>
            I began exploring Python and its ecosystem, working
            with data analysis, exploratory data analysis (EDA)
            and feature engineering.
          </p>

          <p>
            This experience strengthened my understanding of
            data preparation and the analytical foundations
            behind artificial intelligence and machine learning.
          </p>
        </TimelineItem>

        <TimelineItem
          number="03"
          year="2024–25"
          title="Turning ideas into real products."
          tags={["React", "Tailwind CSS", "Kotlin", "Firebase", "Appwrite"]}
        >
          <p>
            The focus shifted from learning individual technologies
            to combining them into complete digital experiences.
          </p>

          <p>
            I built and deployed five websites and developed
            three applications across web and mobile platforms.
            Each project presented a different challenge —
            from interface design and application architecture
            to backend integration.
          </p>

          <p>
            This stage was about translating concepts into
            usable products and developing a more complete
            understanding of software development.
          </p>
        </TimelineItem>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="skills-section section" id="skills">
      <div className="skills-heading">
        <div>
          <SectionLabel number="03">MY TOOLKIT</SectionLabel>

          <h2 className="section-heading">
            Tools I use.
            <br />
            <span className="serif">Ideas I build.</span>
          </h2>
        </div>

        <p>
          A growing technical toolkit shaped by hands-on
          experimentation, project development and continuous learning.
        </p>
      </div>

      
<Stagger className="skills-grid">
  {skills.map((skill, index) => (
    <StaggerItem className="skill-item" key={skill}>
      <span className="skill-number">
        {String(index + 1).padStart(2, "0")}
      </span>

      <span>{skill}</span>

      <span className="skill-arrow">↗</span>
    </StaggerItem>
  ))}
</Stagger>

    </section>
  );
}

function ProjectCard({ project }) {
  return (
<motion.article
  className="project-card"
  initial={{ opacity: 0, y: 50 }}
  whileInView={{ opacity: 1, y: 0 }}
  viewport={{ once: true, amount: 0.15 }}
  transition={{ duration: 0.7, ease: "easeOut" }}
  whileHover={{ y: -8 }}
>      <div className={`project-visual visual-${project.type}`}>
        <div className="visual-top">
          <span>SELECTED WORK / {project.number}</span>
          <span>↗</span>
        </div>

        {project.type === "rental" && (
          <div className="mock-window">
            <div className="mock-nav">
              ESTATE<span>+</span>
            </div>

            <div className="mock-rental">
              <span>FIND YOUR SPACE</span>
              <strong>
                Live somewhere
                <br />
                extraordinary.
              </strong>
              <div className="mock-pill">
                EXPLORE PROPERTIES ↗
              </div>
            </div>
          </div>
        )}

        {project.type === "portfolio" && (
          <div className="mock-portfolio">
            <span>CREATIVE / DEVELOPER</span>
            <strong>
              Less noise.
              <br />
              More meaning.
            </strong>
            <div>SELECTED PROJECTS — 2024</div>
          </div>
        )}

        {project.type === "recipe" && (
          <div className="mock-recipe">
            <span>THE DAILY TABLE</span>
            <strong>
              Good food.
              <br />
              Better moments.
            </strong>
            <div>DISCOVER RECIPES →</div>
          </div>
        )}

        {project.type === "furniture" && (
          <div className="mock-furniture">
            <span>FORM & FUNCTION</span>
            <strong>
              Spaces that
              <br />
              feel like home.
            </strong>
            <div>CURATED LIVING — 2025</div>
          </div>
        )}

        {project.type === "kanvas" && (
          <div className="mock-kanvas">
            <div className="kanvas-title">kanvas.</div>

            <div className="kanvas-columns">
              <div>
                <b>TO DO</b>
                <i />
                <i />
              </div>

              <div>
                <b>IN PROGRESS</b>
                <i />
                <i />
              </div>

              <div>
                <b>DONE</b>
                <i />
                <i />
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="project-details">
        <div className="project-meta">
          <span>{project.category}</span>
          <span>{project.year}</span>
        </div>

        <h3>{project.name}</h3>
        <p>{project.description}</p>

        <div className="project-footer">
          <div className="tag-list">
            {project.stack.map(tech => (
              <span key={tech}>{tech}</span>
            ))}
          </div>

          <span className="project-number">
            {project.number}
          </span>
        </div>
      </div>
    </motion.article>
  );
}

function MobileCard({ app }) {
  return (
    <article className="mobile-card">
      <div className="mobile-card-top">
        <span>APP / {app.number}</span>
        <span>↗</span>
      </div>

      <div className="phone-visual">
        <div className="phone-screen">
          <div className="phone-speaker" />

          <div className="phone-content">
            <span>YOUR NEXT EXPERIENCE</span>
            <strong>{app.name}</strong>

            <div className="phone-lines">
              <i />
              <i />
              <i />
            </div>

            <div className="phone-action" />
          </div>
        </div>
      </div>

      <div className="mobile-card-info">
        <span className="project-category">
          {app.platform}
        </span>

        <h3>{app.name}</h3>
        <p>{app.description}</p>

        <div className="tag-list">
          {app.stack.map(tech => (
            <span key={tech}>{tech}</span>
          ))}
        </div>
      </div>
    </article>
  );
}

function Work() {
  return (
    <section className="work section" id="work">
      <div className="work-header">
        <div>
          <SectionLabel number="04">
            THE PORTFOLIO
          </SectionLabel>

          <h2 className="section-heading">
            Ideas into
            <br />
            <span className="serif">experiences.</span>
          </h2>
        </div>

        <p>
          A collection of digital experiences built through
          experimentation, problem-solving and a passion
          for creating useful products.
        </p>
      </div>

      <div className="work-subheading">
        <div>
          <span>01 — WEB DEVELOPMENT</span>
          <h3>Websites & digital products</h3>
        </div>

        <span className="work-count">05 PROJECTS</span>
      </div>

      <div className="projects-grid">
        {websites.map(project => (
          <ProjectCard
            project={project}
            key={project.number}
          />
        ))}
      </div>

      <div className="work-subheading mobile-subheading">
        <div>
          <span>02 — MOBILE DEVELOPMENT</span>
          <h3>Applications</h3>
        </div>

        <span className="work-count">03 PROJECTS</span>
      </div>

      <div className="mobile-projects">
        {apps.map(app => (
          <MobileCard
            app={app}
            key={app.number}
          />
        ))}
      </div>
    </section>
  );
}

function Philosophy() {
  return (
    <section className="philosophy">
      <div className="philosophy-content">
        <span>THE NEXT CHAPTER</span>

        <h2>
          Still learning.
          <br />
          <span>Always building.</span>
        </h2>

        <p>
          Technology never stands still, and neither do I.
          The next idea is always worth exploring.
        </p>

        <a href="#contact" className="philosophy-link">
          LET'S CREATE SOMETHING MEANINGFUL
          <Arrow diagonal />
        </a>
      </div>

      <div className="philosophy-orbit orbit-one" />
      <div className="philosophy-orbit orbit-two" />
      <div className="philosophy-glow" />
    </section>
  );
}

function Contact() {
  return (
    <footer className="contact section" id="contact">
      <SectionLabel number="05">GET IN TOUCH</SectionLabel>

      <div className="contact-main">
        <div>
          <h2>
            Have an idea?
            <br />
            <span className="serif">Let's build it.</span>
          </h2>

          <p>
            Open to meaningful collaborations, interesting
            projects and opportunities to create something
            exceptional.
          </p>
        </div>

        <a
          className="contact-button"
          href="mailto:hello@example.com"
        >
          START A CONVERSATION
          <Arrow diagonal />
        </a>
      </div>

      <div className="footer-bottom">
        <a href="#home" className="brand footer-brand">
          ◒ DEV/PORTFOLIO
        </a>

        <span>
          DESIGNED WITH INTENTION · BUILT WITH CURIOSITY
        </span>

        <a href="#home">BACK TO TOP ↑</a>

        <span>© 2026</span>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Hero />

      <main>
        <About />
        <Journey />
        <Skills />
        <Work />
        <Arcade/>
        <Philosophy />
      </main>

      <Contact />
    </>
  );
}
