import './Home.css'

const coreSkills = [
  'Linux',
  'Networking Fundamentals',
  'Cybersecurity Fundamentals',
  'Nmap',
  'Metasploit',
  'SQL',
  'Python',
  'Git & GitHub',
  'Virtual Machines',
  'Wireshark',
]

const webSkills = [
  'HTML',
  'CSS',
  'Bootstrap',
  'Tailwind',
  'JavaScript',
  'React',
]

const projects = [
  {
    title: 'Metasploitable 2 Vulnerability Assessment',
    description:
      'Performed reconnaissance, service enumeration, and exploitation on vulnerable services within Metasploitable 2 while documenting the methodology and findings professionally.',
    tech: ['Kali Linux', 'Nmap', 'Metasploit', 'VirtualBox'],
  },
  {
    title: 'FTP Backdoor Exploitation Report',
    description:
      'Analyzed and exploited the vsftpd 2.3.4 backdoor vulnerability on Metasploitable 2 and created a structured penetration testing report documenting the attack workflow and security implications.',
    tech: ['Metasploit', 'Linux', 'Nmap'],
  },
  {
    title: 'Network Traffic & Packet Analysis',
    description:
      'Studied TCP/IP communication, DNS queries, ICMP responses, and packet behavior using tcpdump and Wireshark to understand real-world network communication and security monitoring.',
    tech: ['Wireshark', 'tcpdump', 'Linux'],
  },
  {
    title: 'Personal Portfolio Website',
    description:
      'Designed and developed a personal portfolio website to showcase cybersecurity learning, projects, technical skills, and professional growth.',
    tech: ['HTML', 'CSS', 'Bootstrap', 'Tailwind', 'JavaScript', 'React'],
  },
]

const certifications = [
  'Google Cybersecurity Professional Certificate - In Progress',
  'Tools of the Trade: Linux & SQL - Google/Coursera',
]

function Home() {
  return (
    <main>
      <section className="hero-section" id="home">
        <div className="page-container hero-grid">
          <div className="hero-copy">
            <p className="section-kicker">Portfolio</p>
            <h1>Hussamuddin Ujjainwala</h1>
            <p className="hero-role">
              Cybersecurity Enthusiast & Computer Science Student
            </p>
            <p className="hero-summary">
              Building practical cybersecurity skills through hands-on learning,
              labs, and security research.
            </p>
            <div className="hero-actions">
              <a href="#projects">View Projects</a>
              <a href="#contact" className="button-secondary">
                Contact Me
              </a>
            </div>
          </div>

          <aside className="hero-panel" aria-label="Current focus">
            <p>Current Focus</p>
            <ul>
              <li>Network reconnaissance and enumeration</li>
              <li>Linux, SQL, and security tooling</li>
              <li>Structured technical documentation</li>
            </ul>
          </aside>
        </div>
      </section>

      <section className="content-section" id="about">
        <div className="page-container split-section">
          <div>
            <p className="section-kicker">About</p>
            <h2>Learning security by building, testing, and documenting.</h2>
          </div>
          <div className="section-copy">
            <p>
              I am a Computer Science student currently focused on building
              practical skills in cybersecurity, networking, Linux, and system
              security. I enjoy learning by doing, whether it is analyzing
              network traffic, working with virtual labs like Metasploitable,
              exploring vulnerabilities, or documenting my learning through
              structured reports and notes.
            </p>
            <p>
              Alongside cybersecurity, I also enjoy writing and documenting
              thoughts, ideas, and experiences. I believe strong technical
              skills matter, but the ability to think clearly and explain
              concepts properly matters just as much.
            </p>
          </div>
        </div>
      </section>

      <section className="content-section" id="skills">
        <div className="page-container">
          <div className="section-heading">
            <p className="section-kicker">Skills</p>
            <h2>Tools and concepts I am building around.</h2>
          </div>

          <div className="skills-grid">
            <SkillGroup title="Core Skills" skills={coreSkills} />
            <SkillGroup title="Web / Portfolio Skills" skills={webSkills} />
          </div>
        </div>
      </section>

      <section className="content-section" id="projects">
        <div className="page-container">
          <div className="section-heading">
            <p className="section-kicker">Projects</p>
            <h2>Hands-on work, reports, and technical practice.</h2>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.title}>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">
                  {project.tech.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="page-container education-grid">
          <div className="education-card">
            <p className="section-kicker">Education</p>
            <h2>Royal College of Arts, Science and Commerce, Thane</h2>
            <p>Bachelor of Science in Computer Science</p>
            <span>2025 - Present</span>
          </div>

          <div className="education-card">
            <p className="section-kicker">Certifications</p>
            <ul className="clean-list">
              {certifications.map((certification) => (
                <li key={certification}>{certification}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="page-container blog-preview">
          <div>
            <p className="section-kicker">Writing</p>
            <h2>Notes, reflections, and security learning logs.</h2>
          </div>
          <p>
            Outside cybersecurity, I enjoy writing personal reflections,
            documenting thoughts, and exploring ideas that help me think more
            clearly. I am interested in understanding not only how systems work
            technically, but also how people interact with technology and
            security in the real world.
          </p>
          <a href="/blog">Visit Blog</a>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="page-container contact-grid">
          <div>
            <p className="section-kicker">Contact</p>
            <h2>Let us connect.</h2>
            <p>
              I am open to internships, learning opportunities, collaborations,
              and conversations around cybersecurity, Linux, and practical
              security research.
            </p>
          </div>
          <div className="contact-links">
            <a href="mailto:dev.hussam24@gmail.com">dev.hussam24@gmail.com</a>
            <a
              href="https://www.linkedin.com/in/hussamuddin-ujjainwala-0814202b8/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <a
              href="https://github.com/dev-Hussamuddin?tab=repositories"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}

function SkillGroup({ title, skills }) {
  return (
    <article className="skill-card">
      <h3>{title}</h3>
      <div className="tag-list">
        {skills.map((skill) => (
          <span key={skill}>{skill}</span>
        ))}
      </div>
    </article>
  )
}

export default Home
