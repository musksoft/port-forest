import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import React from "react";
import "./App.css";
import Arcade from "./components/Arcade";

import furniture from "./assets/furniture.png";
import hotel from "./assets/hotel.png";
import invest from "./assets/invest.png";
import mirror from "./assets/mirror.png";
import perfume from "./assets/perfume.png";
import recipes from "./assets/recipes.png";
import rental from "./assets/rental.png";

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



const skillGroups = [
  {
    number: "01",
    title: "Full-Stack Development",
    label: "APPLICATION ENGINEERING",
    description: "From frontend interfaces to backend architecture and APIs.",
    skills: [
      "Next.js",
      "React",
      "TypeScript",
      "JavaScript",
      "Node.js",
      "Express.js",
      "Tailwind CSS",
      "REST APIs"
    ],
    theme: "development",
    size: "large"
  },
  {
    number: "02",
    title: "AI & Automation",
    label: "INTELLIGENT SYSTEMS",
    description: "Connecting AI models, tools and automated workflows.",
    skills: [
      "Make AI",
      "n8n",
      "GitHub Copilot",
      "Claude",
      "Codex",
      "ChatGPT",
      "Prompt Engineering",
      "LLMs",
      "GitHub Actions"
    ],
    theme: "automation",
    size: "large"
  },
  {
    number: "03",
    title: "Databases & Backend",
    label: "DATA ARCHITECTURE",
    description: "Managing data, backend services and integrations.",
    skills: [
      "Microsoft SQL Server",
      "MySQL",
      "PostgreSQL",
      "Supabase",
      "Firebase",
      "PHP"
    ],
    theme: "database",
    size: "small"
  },
  {
    number: "04",
    title: "DevOps & Infrastructure",
    label: "SYSTEMS & DEPLOYMENT",
    description: "Understanding deployment pipelines, servers and development environments.",
    skills: [
      "Git",
      "GitHub",
      "CI/CD",
      "Server Configuration",
      "Server Setup",
      "Deployment",
      "Environment Configuration",
      "Code Quality",
      "Security Analysis",
      "SonarQube",
      "CodeRabbit"
    ],
    theme: "infrastructure",
    size: "large"
  },
  {
    number: "05",
    title: "Data & Machine Learning",
    label: "DATA INTELLIGENCE",
    description: "Exploring datasets, developing features and extracting insights.",
    skills: [
      "Python",
      "EDA",
      "Data Analysis",
      "Feature Engineering",
      "ML Libraries",
      "Data Processing",
      "Tableau",
      "Power BI",
      "Excel"
    ],
    theme: "data",
    size: "small"
  },
  {
    number: "06",
    title: "Mobile Development",
    label: "MOBILE EXPERIENCES",
    description: "Building native and cross-platform mobile applications.",
    skills: [
      "Kotlin",
      "Java",
      "React Native",
      "Expo",
      "Flutter",
      "Android Studio"
    ],
    theme: "mobile",
    size: "small"
  },
  {
    number: "07",
    title: "UI/UX & Creative Design",
    label: "DESIGN & PROTOTYPING",
    description: "Turning ideas into thoughtful interfaces and visual experiences.",
    skills: [
      "Figma",
      "ShadCN UI",
      "Stitch AI",
      "Canva",
      "Adobe Express"
    ],
    theme: "design",
    size: "small"
  },
  {
    number: "08",
    title: "Game Development",
    label: "INTERACTIVE EXPERIENCES",
    description: "Exploring interactive environments, game mechanics and development concepts.",
    skills: [
      "Game Logic",
      "Interactive Systems",
      "Game Design",
      "Programming Fundamentals"
    ],
    theme: "gaming",
    size: "small"
  }
];


const websites = [
  {
    number: "01",
    image: rental,
    category: "WEB DEVELOPMENT",
    year: "2024",
    name: "ShuqStay",
    description:
      "A rental-focused digital experience designed to simplify property discovery and create a seamless browsing journey.",
    stack: ["React", "Tailwind CSS", "Supabase"],
    link: "https://musksoft.github.io/Shuqstay/",
  },

  {
    number: "02",
    image: recipes,
    category: "WEB APPLICATION",
    year: "2024",
    name: "Kitchen Diaries",
    description:
      "An intuitive recipe browsing experience focused on content discovery and usability.",
    stack: ["HTML", "CSS", "JavaScript", "PHP"],
    link: "https://musksoft.github.io/Kitchen-diaries/",
  },

  {
    number: "03",
    image: furniture,
    category: "E-COMMERCE",
    year: "2025",
    name: "SustainSpace",
    description:
      "A refined digital storefront concept presenting furniture through an organized visual interface.",
    stack: ["React", "Tailwind CSS", "Supabase SaaS", "QR code"],
    link: "https://musksoft.github.io/SustainSpace/",
  },

  {
    number: "04",
    image: invest,
    category: "FINTECH / WEB DEVELOPMENT",
    year: "2025",
    name: "InvestIQ",
    description:
      "A digital investment experience designed around financial information, accessibility and intuitive navigation.",
    stack: ["React", "Next.js"],
    link: "https://musksoft.github.io/InvestIQ/",
  },

  {
    number: "05",
    image: mirror,
    category: "WEB DEVELOPMENT",
    year: "2025",
    name: "Mirror",
    description:
      "A visually engaging digital experience with a focus on modern presentation and user interaction.",
    stack: ["React", "CSS", "GSAP"],
    link: "https://musksoft.github.io/mirror-travels/",
  },

  {
    number: "06",
    image: perfume,
    category: "E-COMMERCE",
    year: "2025",
    name: "Amber & Musk",
    description:
      "An elegant product-focused storefront showcasing fragrance collections through a refined interface.",
    stack: ["React", "Tailwind CSS", "Supabase", "Clerk Auth"],
    link: "https://musksoft.github.io/Amber-Musk/",
  },

   {
    number: "07",
    image: hotel,
    category: "HOTEL BOOKING MANAGEMENT",
    year: "2026",
    name: "BookMyHotel.com",
    description:
      "An elegant product-focused storefront showcasing fragrance collections through a refined interface.",
    stack: ["React", "Tailwind CSS", "Supabase", "Clerk Auth"],
    link: "https://musksoft.github.io/BookMyHotel/",
  },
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
      <div className="hero-background">
        <div className="hero-orb hero-orb-one" />
        <div className="hero-orb hero-orb-two" />
        <div className="hero-grid" />
      </div>

      <Navigation />

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 25 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      >
     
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
      </motion.div>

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

function AnimatedCounter({value, suffix = "", duration = 2}){
  const ref = useRef(null);
  const isInView = useInView(ref, {
    once: true,
    amount: 0.5
  });

  const [count, setCount] = React.useState(0);

  React.useEffect(()=>{
    if(!isInView) return;

    let startTime = null;
    let animationFrame;

    const animate = (timestamp) =>{
      if(!startTime) startTime = timestamp;

      const progress = Math.min(
        (timestamp - startTime) / (duration * 1000),
        1
      );

      const easedProgress = 1 - Math.pow(1-progress, 4);

      setCount(Math.floor(easedProgress * value));

      if(progress<1){
        animationFrame = requestAnimationFrame(animate);
      }
    };
    animationFrame=requestAnimationFrame(animate);
    return()=>cancelAnimationFrame(animationFrame);
  }, [isInView, value, duration]);
  return(
    <strong ref={ref}>
      {count}{suffix}
    </strong>
  )
}

function About() {
  return (
    <section className="about section" id="about">
      <div className="about-grid">
        <div>
          <SectionLabel number="01">A LITTLE ABOUT ME</SectionLabel>

          <h2 className="section-heading">
            Hi! I am
            <br />
            <span className="serif">Muskan Shaikh</span>
          </h2>
        </div>

        <div className="about-copy">
          <p className="about-lead">
            I'm a developer who believes that great technology
            begins with a willingness to explore, experiment
            and continuously improve.
          </p>
{/* 
          <p>
            My journey has taken me through programming
            fundamentals, data-driven thinking, artificial
            intelligence and full-stack development.
          </p>

          <p>
            Today, I bring together technical curiosity and an
            appreciation for thoughtful design to create digital
            experiences that are both useful and engaging.
          </p> */}

          <a href="#journey" className="text-link">
            DISCOVER MY JOURNEY <Arrow />
          </a>
        </div>
      </div>

     
<div className="about-stats">
  <div className="stat">
    <AnimatedCounter value={5} />
    <span>WEBSITES DEPLOYED</span>
  </div>

  <div className="stat">
    <AnimatedCounter value={3} />
    <span>APPLICATIONS BUILT</span>
  </div>

  <div className="stat">
    <AnimatedCounter value={17} suffix="+" />
    <span>TECHNOLOGIES EXPLORED</span>
  </div>

  <div className="stat">
    <AnimatedCounter value={3} />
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
            My journey began with learning computational thinking
            and understanding the fundamentals of software development.
          </p>

          <p>
            I explored C, C++ and Java while strengthening my
            programming logic, problem-solving and DSA skills.
          </p>

          <p>
            This stage built the foundation for approaching
            complex problems with structure and logical thinking.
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
            as generative AI introduced new possibilities in technology.
          </p>

          <p>
            I explored Python, data analysis, exploratory data
            analysis (EDA) and feature engineering.
          </p>

          <p>
            This strengthened my understanding of data preparation
            and the foundations of AI and machine learning.
          </p>
        </TimelineItem>

        <TimelineItem
          number="03"
          year="2024–25"
          title="Turning ideas into real products."
          tags={["React", "Tailwind CSS", "Kotlin", "Firebase", "Appwrite"]}
        >
          <p>
            My focus shifted towards combining technologies
            to build complete digital experiences.
          </p>

          <p>
            I built and deployed five websites and developed
            three applications across web and mobile platforms.
          </p>

          <p>
            Each project strengthened my understanding of
            interface design, application architecture and backend integration.
          </p>
        </TimelineItem>

        <TimelineItem
          number="04"
          year="2025–26"
          title="Professional experience. Engineering beyond projects."
          tags={[
            "Full-Stack Engineering",
            "AI Automation",
            "DevOps",
            "Server Management",
            "Professional Development"
          ]}
        >
          <p>
            Moving beyond personal projects into professional
            software development and real-world engineering workflows.
          </p>

          <p>
            Working with full-stack technologies, AI automation,
            databases, deployment workflows and server configuration.
          </p>

          <p>
            <strong>JUNIOR SOFTWARE ENGINEER · WAZIN INTERNATIONAL INVESTMENT COMPANY</strong>
          </p>

          <p>
            Focused on building reliable solutions, improving
            workflows and continuously growing as an engineer.
          </p>
        </TimelineItem>

      </div>
    </section>
  );
}


// function Skills() {
//   return (
//     <section className="skills-section section" id="skills">
//       <div className="skills-heading">
//         <div>
//           <SectionLabel number="03">MY TOOLKIT</SectionLabel>

//           <h2 className="section-heading">
//             Tools I use.
//             <br />
//             <span className="serif">Ideas I build.</span>
//           </h2>
//         </div>

//         <p>
//           A growing technical toolkit shaped by hands-on
//           experimentation, project development and continuous learning.
//         </p>
//       </div>

      
// <Stagger className="skills-grid">
//   {skills.map((skill, index) => (
//     <StaggerItem className="skill-item" key={skill}>
//       <span className="skill-number">
//         {String(index + 1).padStart(2, "0")}
//       </span>

//       <span>{skill}</span>

//       <span className="skill-arrow">↗</span>
//     </StaggerItem>
//   ))}
// </Stagger>

//     </section>
//   );
// }


function Skills() {
  return (
    <section className="skills-section section" id="skills">

      <div className="skills-heading">
        <div>
          <SectionLabel number="04">
            THE TECHNICAL ECOSYSTEM
          </SectionLabel>

          <h2 className="section-heading">
            More than
            <br />
            <span className="serif">just writing code.</span>
          </h2>
        </div>

        <p>
          A multidisciplinary toolkit spanning software
          engineering, intelligent automation, infrastructure,
          data, interactive experiences and digital product design.
        </p>
      </div>

  
      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <Reveal
            className={`skill-card skill-${group.theme} ${
              group.size === "large" ? "skill-large" : ""
            }`}
            key={group.number}
          >
            <div className="skill-card-top">
              <span className="skill-card-number">
                {group.number}
              </span>

              <span className="skill-card-label">
                {group.label}
              </span>

              <span className="skill-card-arrow">
                ↗
              </span>
            </div>

            <div className="skill-card-main">
              <h3>{group.title}</h3>
              <p>{group.description}</p>
            </div>

            <div className="skill-card-tags">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>

            <div className="skill-card-bottom">
              <span>TECHNICAL DOMAIN</span>
              <span>{group.number} / 08</span>
            </div>

            <div className="skill-card-decoration" />
          </Reveal>
        ))}
      </div>

      <div className="skills-bottom-note">
        <span>CONTINUOUSLY EXPANDING THE TOOLKIT</span>
        <span>LEARN · BUILD · EXPERIMENT · REPEAT ↗</span>
      </div>

    </section>
  );
}



function ProjectCard({ project }) {
  return (
    <motion.a
      href={project.link}
      target="_blank"
      rel="noopener noreferrer"
      className="project-card"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.7, ease: "easeOut" }}
      whileHover={{ y: -8 }}
      style={{
        display: "block",
        textDecoration: "none",
        color: "inherit",
        cursor: "pointer"
      }}
    >
      <div className="project-visual">
        <img
          src={project.image}
          alt={project.name}
          className="project-image"
        />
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
    </motion.a>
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

        <span className="work-count">
          07 PROJECTS
        </span>
      </div>

      <div className="projects-grid">
        {websites.map(project => (
          <ProjectCard
            project={project}
            key={project.number}
          />
        ))}
      </div>
{/* 
      <div className="work-subheading mobile-subheading">
        <div>
          <span>02 — MOBILE DEVELOPMENT</span>
          <h3>Applications</h3>
        </div>

        <span className="work-count">
          03 PROJECTS
        </span>
      </div>

      <div className="mobile-projects">
        {apps.map(app => (
          <MobileCard
            app={app}
            key={app.number}
          />
        ))}
      </div> */}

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


const achievements = [
  {
    number: "01",
    year: "2026",
    category: "ACADEMIC DISTINCTION",
    title: "First Class Honours",
    subtitle: "Bachelor's Degree in Software Engineering",
    description:
      "Graduated with First Class Honours in Software Engineering, recognising strong academic performance and achievement throughout the degree.",
    trophy: "🏆",
    theme: "gold"
  },
  {
    number: "02",
    year: "2025",
    category: "ACADEMIC EXCELLENCE",
    title: "Best Student Award",
    subtitle: "NCC Education · Level 5 Diploma in Computing",
    description:
      "Awarded for achieving the highest overall academic performance in the Level 5 Diploma in Computing.",
    trophy: "🏅",
    theme: "silver"
  },
  {
    number: "03",
    year: "2020",
    category: "NATIONAL RECOGNITION",
    title: "All India Topper",
    subtitle: "English Language · Board Examinations",
    description:
      "Achieved All India Topper distinction in English Language in Board Examinations with a perfect score of 100%, and secured 100/100 in Information Technology while ranking 3rd overall in the school. 	",
    trophy: "🥇",
    theme: "teal"
  },
  {
    number: "04",
    year: "2025",
    category: "PROFESSIONAL SPECIALISATION",
    title: "MLOps + DevOps Specialisation",
    subtitle: "Duke University",
    description:
      "Completed a specialised learning pathway exploring machine learning operations and modern DevOps practices.",
    trophy: "🎓",
    theme: "teal"
  }
];



function Achievements() {
  return (
    <section
      className="achievements section"
      id="achievements"
    >
      <div className="achievements-heading">
        <div>
          <SectionLabel number="03">
            RECOGNITION & MILESTONES
          </SectionLabel>

          <h2 className="section-heading">
            A little recognition.
            <br />
            <span className="serif">
              A lot of dedication.
            </span>
          </h2>
        </div>

        <p>
          Some milestones deserve to be remembered.
          From academic excellence to specialised
          learning, each represents a step forward.
        </p>
      </div>

      <div className="achievement-list">
        {achievements.map((item, index) => (
          <Reveal
            className={`achievement-row achievement-${item.theme}`}
            key={item.number}
          >
            <div className="achievement-year">
              <span>YEAR</span>
              <strong>{item.year}</strong>
            </div>

            <div className="achievement-art">
              <div className="trophy-decoration decoration-one" />
              <div className="trophy-decoration decoration-two" />

              <span className="trophy-number">
                {item.number}
              </span>

              <div className="trophy-illustration">
                {item.trophy}
              </div>

              <span className="trophy-caption">
                {item.category}
              </span>
            </div>

            <div className="achievement-info">
              <span className="achievement-category">
                {item.category}
              </span>

              <h3>{item.title}</h3>

              <span className="achievement-subtitle">
                {item.subtitle}
              </span>

              <p>{item.description}</p>

              <div className="achievement-recognition">
                <span>PERSONAL MILESTONE</span>
                <span>✳</span>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <div className="achievement-footer">
        <span>EVERY MILESTONE TELLS A STORY.</span>
        <span>THE JOURNEY CONTINUES ↗</span>
      </div>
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
                <Achievements />

        <Skills />
        <Work />
        <Arcade/>
        <Philosophy />
      </main>

      <Contact />
    </>
  );
}
