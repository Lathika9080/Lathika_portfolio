
import './App.css'

function App() {
  return (
    <div className="portfolio">

      <nav className="navbar">
        <a href="#home" className="logo">LATHIKA<span>.</span></a>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#certifications">Certifications</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="home" id="home">
        <div className="home-content">
          <p className="welcome">HELLO, WELCOME TO MY PORTFOLIO</p>
          <h1>I'm <span>Lathika B</span></h1>
          <h2>IT Student | Aspiring Software Developer</h2>
          <p className="intro">
            Passionate about technology, programming and
            creating meaningful digital experiences.
            I love learning new skills and turning ideas
            into creative projects.
          </p>
          <div className="home-buttons">
            <a href="#projects" className="btn">Explore My Work</a>
            <a href="#contact" className="btn outline">Contact Me</a>
          </div>
        </div>

        <div className="profile">
          <div className="profile-circle">LB</div>
          <div className="profile-label">B.Tech IT Student</div>
        </div>
      </section>

      <section className="section about" id="about">
        <p className="small-heading">GET TO KNOW ME</p>
        <h2>About <span>Me</span></h2>
        <p className="section-description">
          I am Lathika B, pursuing B.Tech in Information
          Technology at Alliance University. I am interested
          in software development, programming and frontend
          development. I enjoy learning new technologies,
          solving problems and developing creative applications.
          My goal is to become a skilled software developer.
        </p>

        <div className="education-card">
          <h3>Education</h3>
          <p><strong>B.Tech – Information Technology</strong></p>
          <p>Alliance University | 2023–2027</p>
          <p>CGPA: 7.1</p>
          <div className="education-details">
            <div>
              <strong>12th Grade</strong>
              <p>2023 | 73%</p>
            </div>
            <div>
              <strong>10th Grade</strong>
              <p>2021 | 82%</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section skills" id="skills">
        <p className="small-heading">WHAT I CAN DO</p>
        <h2>My Technical <span>Skills</span></h2>

        <div className="skill-container">
          {['C', 'C++', 'Java', 'HTML', 'CSS',
            'MySQL', 'Git & GitHub', 'VS Code', 'Figma'].map(skill => (
            <div className="skill-card" key={skill}>
              <span>✦</span>
              {skill}
            </div>
          ))}
        </div>
      </section>

      <section className="section projects" id="projects">
        <p className="small-heading">WHAT I'VE WORKED ON</p>
        <h2>My <span>Projects</span></h2>

        <div className="project-container">
          <div className="project-card">
            <div className="project-icon">🧸</div>
            <h3>KIDORA</h3>
            <p>
              An online toy shopping platform bringing fun,
              happiness and creativity to children through
              an enjoyable shopping experience.
            </p>
            <span className="tech">HTML · CSS · React JS</span>
          </div>

          <div className="project-card">
            <div className="project-icon">🚦</div>
            <h3>Smart Traffic Light Controller</h3>
            <p>
              An academic project based on a smart traffic
              light control system using Arduino Uno.
            </p>
            <span className="tech">Arduino Uno</span>
          </div>

          <div className="project-card">
            <div className="project-icon">🛒</div>
            <h3>Smart Trolley Connecting with Wi-Fi</h3>
            <p>
              An academic project involving a smart trolley
              concept with Wi-Fi connectivity and sensors.
            </p>
            <span className="tech">Arduino Uno · Sensors</span>
          </div>
        </div>
      </section>

      <section className="section certifications" id="certifications">
        <p className="small-heading">MY LEARNING JOURNEY</p>
        <h2>My <span>Certifications</span></h2>

        <div className="certificate-container">
          <div className="certificate-card">
            <span>01</span>
            <h3>Microsoft Azure Fundamentals</h3>
            <p>Microsoft · 2023</p>
          </div>
          <div className="certificate-card">
            <span>02</span>
            <h3>DevOps on AWS</h3>
            <p>Coursera · 2025</p>
          </div>
          <div className="certificate-card">
            <span>03</span>
            <h3>Introduction to Hardware on OS</h3>
            <p>Coursera · 2024</p>
          </div>
        </div>
      </section>

      <section className="section hobbies">
        <p className="small-heading">OUTSIDE TECHNOLOGY</p>
        <h2>My <span>Hobbies</span></h2>
        <div className="hobby-container">
          <div>📚 Reading Books</div>
          <div>🧩 Solving Puzzles</div>
          <div>💡 Brain Teasers</div>
        </div>
      </section>

      <section className="section contact" id="contact">
        <p className="small-heading">LET'S CONNECT</p>
        <h2>Get In <span>Touch</span></h2>
        <p className="section-description">
          Have an opportunity or want to connect?
          Feel free to reach out. I'd love to hear from you!
        </p>

        <div className="contact-card">
          <p>✉ Personal Email</p>
          <a href="mailto:lathika10405@gmail.com">
            lathika10405@gmail.com
          </a>
          <p>✉ University Email</p>
          <a href="mailto:blathikabtech23@ced.alliance.edu.in">
            blathikabtech23@ced.alliance.edu.in
          </a>
        </div>
      </section>

      <footer>
        <h3>LATHIKA<span>.</span></h3>
        <p>Designed and developed with ❤️ using React</p>
        <p>© 2026 Lathika B. All Rights Reserved.</p>
      </footer>

    </div>
  )
}

export default App
