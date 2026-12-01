
import './App.css'
import sanjayPhoto from './assets/sanjay.jpg'

function App() {
  const projects = [
    {
     title: 'CodeMentor AI',
     category: 'AI-Powered Programming Tutor',
     description:
        'A real-time programming tutor designed to help students understand code through guided learning and AI-powered hints. Includes a React frontend, help section, form validation and EmailJS contact integration. AI tutoring and backend development are in progress.',
     tech: ['React', 'Vite', 'JavaScript', 'Python', 'Flask', 'EmailJS'],
     status: 'In Progress',
     number: '01',
     repo: 'https://github.com/PRAJAPATBOI/codementor-ai',
   },
    {
      title: 'AI Resume Intelligence',
      category: 'Artificial Intelligence',
      description:
        'An intelligent resume analysis system using NLP and machine learning to evaluate candidate profiles.',
      tech: ['Python', 'NLP', 'Pandas', 'Scikit-learn'],
      status: 'Machine Learning Project',
      number: '02',
    },
    {
      title: 'Smart Attendance System',
      category: 'Web Development',
      description:
        'A smart attendance management solution designed using QR codes and RFID technology.',
      tech: ['Python', 'Database', 'QR', 'RFID'],
      status: 'Academic Project',
      number: '03',
    },
    {
      title: 'PeoplePay360',
      category: 'Full Stack Development',
      description:
        'An integrated HR and payroll management system for employee records, attendance, leave and salary management.',
      tech: ['React', 'JavaScript', 'HRMS', 'Database'],
      status: 'Academic Project',
      number: '04',
      repo: 'https://github.com/sanjaybhati27/HR-payrole360',
    },
  ]

  const skillGroups = [
    {
      title: 'Programming Languages',
      subtitle: 'Building the foundation',
      skills: ['Python', 'JavaScript', 'SQL', 'HTML', 'CSS'],
    },
    {
      title: 'AI & Data Analytics',
      subtitle: 'Working with data and intelligence',
      skills: ['NumPy', 'Pandas', 'Scikit-learn', 'Power BI', 'Excel'],
    },
    {
      title: 'Development Tools',
      subtitle: 'Tools I work with',
      skills: ['React.js', 'Git', 'GitHub', 'VS Code', 'Jupyter Notebook'],
    },
  ]

  const services = [
    {
      number: '01',
      icon: '⌘',
      title: 'Software Development',
      description:
        'Building responsive web applications and practical software solutions using modern development technologies.',
    },
    {
      number: '02',
      icon: '✧',
      title: 'AI & Machine Learning',
      description:
        'Exploring intelligent applications, machine learning concepts and AI-powered solutions.',
    },
    {
      number: '03',
      icon: '▥',
      title: 'Data Analytics',
      description:
        'Working with datasets, data visualization and analytical tools to discover meaningful insights.',
    },
  ]

  const education = [
    {
      year: '2024 – 2027',
      degree: 'B.Tech – Computer Science Engineering',
      institute: 'MBM University, Jodhpur',
      description:
        'Currently pursuing B.Tech through lateral entry, focusing on software development, artificial intelligence and data analytics.',
      status: 'Currently Pursuing',
    },
    {
      year: '2022 – 2024',
      degree: 'Diploma – Computer Science Engineering',
      institute: 'Government Polytechnic College, Jodhpur',
      description:
        'Completed diploma with a strong foundation in computer science, programming and technology.',
      status: 'Completed',
    },
  ]

  const experiences = [
    {
      year: 'June 2026 – July 2026',
      role: 'Software Development Intern',
      company: 'XCEED Systems Pvt. Ltd.',
      description:
        'Gained practical exposure to software development and worked on project-related tasks during the internship.',
      type: 'Internship',
    },
  ]

  const learningAreas = [
    {
      title: 'Artificial Intelligence',
      description: 'Exploring AI concepts and intelligent applications.',
      tag: 'Learning Focus',
    },
    {
      title: 'Data Analytics',
      description: 'Developing practical skills in data analysis and visualization.',
      tag: 'Learning Focus',
    },
    {
      title: 'Software Engineering',
      description: 'Improving development practices and problem-solving skills.',
      tag: 'Learning Focus',
    },
  ]

  return (
    <div className="portfolio">
      {/* NAVBAR */}

      <nav className="navbar">
        <a href="#home" className="logo">
          SB<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-btn">
          Let's Talk ↗
        </a>
      </nav>

      <main>
        {/* HER
        {/* PREMIUM HERO */}

        <section className="hero premium-hero" id="home">
          <div className="hero-glow hero-glow-one" />
          <div className="hero-glow hero-glow-two" />

          <div className="hero-content">
            <div className="hero-status">
              <span className="note-dot" />
              OPEN TO INTERNSHIP OPPORTUNITIES
            </div>

            <p className="eyebrow">
              <span className="eyebrow-line" />
              COMPUTER SCIENCE ENGINEER
            </p>

            <h1 className="premium-title">
              Hello, I'm
              <br />
              <span>Sanjay Bhati.</span>
            </h1>

            <h2 className="premium-role">
              Software Developer
              <span className="hero-divider"> / </span>
              AI Enthusiast
            </h2>

            <p className="hero-description">
              I build modern web applications and explore intelligent
              technologies to solve real-world problems. Passionate
              about software development, Artificial Intelligence
              and continuous learning.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-btn">
                Explore My Work <span>↗</span>
              </a>

              <a href="#contact" className="secondary-btn">
                Let's Connect ↗
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/sanjaybhati27"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/sanjay-bhati-61a987307/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>

              <a href="mailto:sanjaybhati16801@gmail.com">
                Email ↗
              </a>
            </div>
          </div>

          <div className="hero-visual premium-visual">
            <div className="hero-decoration decoration-one" />
            <div className="hero-decoration decoration-two" />

            <div className="profile-card premium-profile-card">
              <div className="profile-image-wrap">
                <img
                  src={sanjayPhoto}
                  alt="Sanjay Bhati"
                  className="profile-photo"
                />
              </div>

              <div className="profile-caption">
                SANJAY BHATI
              </div>

              <p className="profile-subtitle">
                Software Developer | AI Enthusiast
              </p>

              <div className="availability">
                <span />
                Available for opportunities
              </div>

              <div className="floating-card">
                <span>✦</span>
                <div>
                  <strong>Always Building</strong>
                  <small>Always Learning</small>
                </div>
              </div>
            </div>
          </div>
        </section>O */

        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">
              <span className="eyebrow-line" />
              WELCOME TO MY PORTFOLIO
            </p>

            <h1>
              Hi, I'm <span>Sanjay Bhati.</span>
            </h1>

            <h2>
              Software Developer <span className="hero-divider">|</span> AI
              Enthusiast
            </h2>

            <p className="hero-description">
              I am a Computer Science Engineering student passionate about
              building intelligent applications, solving real-world problems
              and exploring emerging technologies.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-btn">
                Explore My Work <span>↗</span>
              </a>

              <a href="#contact" className="secondary-btn">
                Contact Me
              </a>

              <a
                href="/Sanjay_Bhati_Resume.pdf"
                download="Sanjay_Bhati_Resume.pdf"
                className="secondary-btn"
              >
                Resume ↓
              </a>
            </div>

            <div className="social-links">
              <a
                href="https://github.com/sanjaybhati27"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>

              <a
                href="https://www.linkedin.com/in/sanjay-bhati-61a987307/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>

              <a href="mailto:sanjaybhati16801@gmail.com">
                Email ↗
              </a>
            </div>

            <div className="hero-note">
              <span className="note-dot" />
              Open to internship opportunities
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-decoration decoration-one" />
            <div className="hero-decoration decoration-two" />

            <div className="profile-card">
              <div className="profile-image-wrap">
                <img
                  src={sanjayPhoto}
                  alt="Sanjay Bhati"
                  className="profile-photo"
                />
              </div>

              <div className="profile-caption">
                COMPUTER SCIENCE ENGINEER
              </div>

              <div className="availability">
                <span />
                Available for opportunities
              </div>

              <div className="floating-card">
                <span>✦</span>
                <div>
                  <strong>Building the Future</strong>
                  <small>One project at a time</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ABOUT */}

        <section className="about section" id="about">
          <div className="section-heading">
            <p className="eyebrow">GET TO KNOW ME</p>
            <h2>
              About <span>Me</span>
            </h2>
          </div>

          <div className="about-content">
            <div className="about-text">
              <p>
                Hello! I'm Sanjay Bhati, a Computer Science Engineering
                student at MBM University, Jodhpur. I also hold a Diploma
                in Computer Science Engineering from Government
                Polytechnic College, Jodhpur.
              </p>

              <p>
                I enjoy working with Python, Artificial Intelligence,
                Data Analytics and Web Development. I love transforming
                ideas into practical projects and continuously improving
                my technical skills.
              </p>

              <p>
                My goal is to grow as a software professional, contribute
                to meaningful projects and build technology-driven
                solutions that make a difference.
              </p>

              <a href="#contact" className="text-link">
                Let's work together ↗
              </a>
            </div>

            <div className="about-highlight">
              <div className="highlight-icon">✦</div>
              <h3>Curious Mind.</h3>
              <h3 className="highlight-gradient">Creative Builder.</h3>
              <p>
                Passionate about technology, continuous learning and
                solving real-world problems.
              </p>
            </div>
          </div>

          <div className="stats">
            <div className="stat-card">
              <strong>04+</strong>
              <span>Academic Projects</span>
            </div>

            <div className="stat-card">
              <strong>10+</strong>
              <span>Technologies</span>
            </div>

            <div className="stat-card">
              <strong>2027</strong>
              <span>Expected Graduation</span>
            </div>
          </div>
        </section>

        {/* SERVICES */}

        <section className="section" id="services">
          <div className="section-heading">
            <p className="eyebrow">WHAT I CAN DO</p>
            <h2>
              My <span>Services</span>
            </h2>
            <p className="section-description">
              Areas where I enjoy creating, exploring and developing
              technology-driven solutions.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="service-top">
                  <span className="service-icon">{service.icon}</span>
                  <span className="service-number">{service.number}</span>
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <a href="#contact" className="service-link">
                  Let's Connect ↗
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* SKILLS */}

        <section className="section skills-section" id="skills">
          <div className="section-heading">
            <p className="eyebrow">MY TECHNICAL EXPERTISE</p>
            <h2>
              Technical <span>Skills</span>
            </h2>
            <p className="section-description">
              Technologies and tools I use while learning and building
              projects.
            </p>
          </div>

          <div className="skill-groups">
            {skillGroups.map((group, index) => (
              <article className="skill-group" key={group.title}>
                <div className="skill-group-heading">
                  <span>0{index + 1}</span>
                  <div>
                    <h3>{group.title}</h3>
                    <p>{group.subtitle}</p>
                  </div>
                </div>

                <div className="skills-grid">
                  {group.skills.map((skill) => (
                    <div className="skill" key={skill}>
                      <span className="skill-check">✦</span>
                      {skill}
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* EDUCATION */}

        <section className="section" id="education">
          <div className="section-heading">
            <p className="eyebrow">MY ACADEMIC JOURNEY</p>
            <h2>
              Education & <span>Experience</span>
            </h2>
          </div>

          <div className="timeline-heading">
            <span className="timeline-heading-icon">▤</span>
            <h3>Education</h3>
          </div>

          <div className="education-grid">
            {education.map((item) => (
              <article className="education-card" key={item.degree}>
                <span className="timeline-year">{item.year}</span>

                <h3>{item.degree}</h3>
                <h4>{item.institute}</h4>
                <p>{item.description}</p>

                <span className="timeline-status">{item.status}</span>
              </article>
            ))}
          </div>

          <div className="timeline-heading experience-heading">
            <span className="timeline-heading-icon">⌘</span>
            <h3>Professional Experience</h3>
          </div>

          <div className="experience-grid">
            {experiences.map((item) => (
              <article className="experience-card" key={item.company}>
                <div className="experience-top">
                  <span className="timeline-year">{item.year}</span>
                  <span className="experience-type">{item.type}</span>
                </div>

                <h3>{item.role}</h3>
                <h4>{item.company}</h4>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        {/* PROJECTS */}

        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <p className="eyebrow">MY RECENT WORK</p>
            <h2>
              Featured <span>Projects</span>
            </h2>
            <p className="section-description">
              A collection of academic and practical projects that
              reflect my interest in technology.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <div className="project-card-top">
                  <span className="project-number">{project.number}</span>
                  <span className="project-arrow">↗</span>
                </div>

                <p className="project-category">{project.category}</p>

                <h3>{project.title}</h3>
                <p className="project-description">{project.description}</p>

                <div className="project-tech">
                  {project.tech.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="project-bottom">
                  <span className="project-status">{project.status}</span>

                  {project.repo ? (
  <a
    href={project.repo}
    target="_blank"
    rel="noreferrer"
    className="project-github-link"
  >
    View Source Code ↗
  </a>
) : (
  <span className="project-status">
    Repository Coming Soon
  </span>
)}
                </div>
              </article>
            ))}
          </div>

          <a
            href="https://github.com/sanjaybhati27"
            target="_blank"
            rel="noreferrer"
            className="secondary-btn github-button"
          >
            Explore My GitHub ↗
          </a>
        </section>

        {/* CERTIFICATIONS & LEARNING */}

        <section className="section learning-section" id="certifications">
          <div className="section-heading">
            <p className="eyebrow">GROWTH NEVER STOPS</p>
            <h2>
              Learning & <span>Development</span>
            </h2>
            <p className="section-description">
              Areas I am continuously exploring to strengthen my
              knowledge and technical capabilities.
            </p>
          </div>

          <div className="learning-grid">
            {learningAreas.map((area) => (
              <article className="learning-card" key={area.title}>
                <span className="learning-icon">✧</span>
                <span className="learning-tag">{area.tag}</span>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </article>
            ))}
          </div>

          <p className="learning-note">
            Verified certifications can be added here as they are earned.
          </p>
        </section>

        {/* ACHIEVEMENTS */}

        <section className="section achievements" id="achievements">
          <div className="section-heading">
            <p className="eyebrow">MILESTONES & ACTIVITIES</p>
            <h2>
              Achievements & <span>Activities</span>
            </h2>
          </div>

          <article className="achievement-card">
            <div className="achievement-icon">✦</div>

            <div className="achievement-content">
              <span className="achievement-label">HACKATHON</span>
              <h3>Odoo Hackathon 2026</h3>
              <p>
                Hackathon experience focused on technology,
                collaboration, innovation and problem-solving.
              </p>
            </div>

            <span className="achievement-year">2026</span>
          </article>
        </section>

        {/* GITHUB / SOCIAL */}

        <section className="section connect-section" id="connect">
          <div className="section-heading">
            <p className="eyebrow">FIND ME ONLINE</p>
            <h2>
              Let's Connect <span>Online</span>
            </h2>
          </div>

          <div className="connect-grid">
            <a
              href="https://github.com/sanjaybhati27"
              target="_blank"
              rel="noreferrer"
              className="connect-card"
            >
              <span className="connect-icon">⌘</span>
              <div>
                <h3>GitHub</h3>
                <p>Explore my code and projects</p>
              </div>
              <span className="connect-arrow">↗</span>
            </a>

            <a
              href="https://www.linkedin.com/in/sanjay-bhati-61a987307/"
              target="_blank"
              rel="noreferrer"
              className="connect-card"
            >
              <span className="connect-icon">in</span>
              <div>
                <h3>LinkedIn</h3>
                <p>Connect professionally</p>
              </div>
              <span className="connect-arrow">↗</span>
            </a>
          </div>
        </section>

        {/* CONTACT */}

        <section className="contact section" id="contact">
          <div className="contact-decoration" />

          <p className="eyebrow">HAVE AN IDEA?</p>

          <h2>
            Let's Build Something <span>Amazing.</span>
          </h2>

          <p>
            I'm open to internship opportunities, collaborations and
            exciting technology projects. Feel free to get in touch!
          </p>

          <div className="contact-buttons">
            <a
              className="primary-btn"
              href="mailto:sanjaybhati16801@gmail.com"
            >
              Let's Talk <span>↗</span>
            </a>

            <a
              href="/Sanjay_Bhati_Resume.pdf"
              download="Sanjay_Bhati_Resume.pdf"
              className="secondary-btn"
            >
              Download Resume ↓
            </a>
          </div>

          <p className="contact-email">
            sanjaybhati16801@gmail.com
          </p>
        </section>
      </main>

      {/* FOOTER */}

      <footer>
        <a href="#home" className="logo">
          SB<span>.</span>
        </a>

        <p>Designed & Built by Sanjay Bhati © 2026</p>

        <a href="#home" className="back-top">
          Back to top ↑
        </a>
      </footer>
    </div>
  )
}

export default App
