import React, { useState, useEffect } from 'react';
import {
  Github,
  Linkedin,
  Mail,
  FileText,
  ExternalLink,
  Code,
  Database,
  Brain,
  Cpu,
  MapPin,
  Award,
  BookOpen,
  Menu,
  X,
  ChevronUp
} from 'lucide-react';

const Portfolio = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Update active section based on scroll position
      const sections = ['home', 'about', 'skills', 'experience', 'projects', 'publications', 'honors'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
          }
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'publications', label: 'Publications' },
  ];

  return (
    <div className="min-h-screen bg-slate-900 text-slate-300 font-sans selection:bg-teal-500 selection:text-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-slate-900/90 backdrop-blur-md shadow-lg py-4' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="text-2xl font-bold text-teal-400 font-mono tracking-tighter cursor-pointer" onClick={() => scrollToSection('home')}>
            &lt;NinhHa /&gt;
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className={`text-sm font-medium transition-colors hover:text-teal-400 ${activeSection === link.id ? 'text-teal-400' : 'text-slate-400'}`}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-300 hover:text-teal-400">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-slate-800 shadow-xl border-t border-slate-700">
            <div className="flex flex-col p-4 space-y-4">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`text-left text-sm font-medium ${activeSection === link.id ? 'text-teal-400' : 'text-slate-300'}`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20">
        <div className="container mx-auto px-6">
          <div className="flex flex-col-reverse md:flex-row items-center justify-between">
            <div className="md:w-1/2 space-y-6">
              <p className="text-teal-400 font-mono text-lg">Hi, my name is</p>
              <h1 className="text-5xl md:text-7xl font-bold text-slate-100">
                Van-Ninh Ha.
              </h1>
              <h2 className="text-4xl md:text-6xl font-bold text-slate-400">
                I build intelligent systems.
              </h2>
              <p className="max-w-xl text-lg text-slate-400 leading-relaxed">
                I'm an <span className="text-teal-400">AI Engineer</span> and Software Engineer specializing in bridging the gap between theoretical research and practical implementation. My focus is on Machine Learning, Computer Vision, and scalable Backend systems.
              </p>

              <div className="flex space-x-4 pt-4">
                <a href="mailto:ninhhv.work@gmail.com" className="px-6 py-3 border border-teal-400 text-teal-400 rounded hover:bg-teal-400/10 transition-colors duration-300">
                  Contact Me
                </a>
                <a href="#projects" onClick={(e) => { e.preventDefault(); scrollToSection('projects') }} className="px-6 py-3 bg-teal-400 text-slate-900 rounded font-medium hover:bg-teal-300 transition-colors duration-300">
                  View Work
                </a>
              </div>

              <div className="flex space-x-6 pt-8 text-slate-400">
                <a href="https://github.com/ninhhv0012" target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-transform hover:-translate-y-1">
                  <Github size={24} />
                </a>
                <a href="https://www.linkedin.com/in/ninhha0012/" target="_blank" rel="noreferrer" className="hover:text-teal-400 transition-transform hover:-translate-y-1">
                  <Linkedin size={24} />
                </a>
                <a href="mailto:ninhhv.work@gmail.com" className="hover:text-teal-400 transition-transform hover:-translate-y-1">
                  <Mail size={24} />
                </a>
              </div>
            </div>

            {/* Abstract Graphic/Avatar Placeholder */}
            <div className="md:w-1/2 flex justify-center mb-12 md:mb-0">
              <div className="relative w-64 h-64 md:w-80 md:h-80 group">
                <div className="absolute inset-0 border-2 border-teal-400 rounded-lg translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-300"></div>
                <div className="absolute inset-0 bg-slate-700 rounded-lg overflow-hidden grayscale hover:grayscale-0 transition-all duration-300">
                  {/* Placeholder for Profile Image */}
                  <div className="w-full h-full flex items-center justify-center bg-slate-800 text-teal-500">
                    <Brain size={64} opacity={0.5} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-slate-800/50">
        <div className="container mx-auto px-6">
          <div className="flex items-center mb-12">
            <h2 className="text-3xl font-bold text-slate-100 flex items-center">
              <span className="text-teal-400 font-mono text-2xl mr-2">01.</span> About Me
            </h2>
            <div className="h-px bg-slate-700 flex-grow ml-4"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="md:col-span-2 space-y-4 text-slate-400 leading-relaxed">
              <p>
                Hello! I'm Ninh, a passionate developer based in Thai Nguyen, Vietnam. I graduated with Distinction (GPA 3.59/4.0) from <span className="text-teal-400">Thai Nguyen University of Information and Communication Technology</span>.
              </p>
              <p>
                My main objective is to leverage deep expertise in <span className="text-teal-400">AI, Machine Learning, and IoT</span> to drive technological innovation. I enjoy tackling complex problems, from optimizing backend microservices in Golang/Python to developing high-accuracy Computer Vision models.
              </p>
              <p>
                I actively participate in the scientific community with several peer-reviewed publications and seek to cultivate technical excellence through mentorship and knowledge sharing.
              </p>
            </div>
            <div className="md:col-span-1">
              <div className="bg-slate-900 p-6 rounded-lg border border-slate-700">
                <h3 className="text-white font-bold mb-4 flex items-center gap-2"><MapPin size={18} className="text-teal-400" /> Location</h3>
                <p className="text-slate-400 mb-4">Thai Nguyen, Viet Nam</p>

                <h3 className="text-white font-bold mb-4 flex items-center gap-2"><Award size={18} className="text-teal-400" /> Education</h3>
                <p className="text-slate-400">ICTU - Thai Nguyen Univ.</p>
                <p className="text-sm text-teal-400">Distinction (2019-2024)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex items-center mb-12">
            <h2 className="text-3xl font-bold text-slate-100 flex items-center">
              <span className="text-teal-400 font-mono text-2xl mr-2">02.</span> Technical Skills
            </h2>
            <div className="h-px bg-slate-700 flex-grow ml-4"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <SkillCard
              icon={<Code size={32} />}
              title="Languages"
              skills={['Python', 'Golang', 'JavaScript', 'PHP', 'R']}
            />
            <SkillCard
              icon={<Brain size={32} />}
              title="AI & ML"
              skills={['Computer Vision', 'NLP', 'Deep Learning', 'PyTorch/TensorFlow', 'OpenCV']}
            />
            <SkillCard
              icon={<Database size={32} />}
              title="Databases"
              skills={['PostgreSQL', 'MySQL', 'MongoDB', 'Redis']}
            />
            <SkillCard
              icon={<Cpu size={32} />}
              title="Frameworks & Tools"
              skills={['FastAPI', 'ReactJS', 'Docker', 'Microservices', 'Git/CI-CD']}
            />
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="py-24 bg-slate-800/50">
        <div className="container mx-auto px-6">
          <div className="flex items-center mb-12">
            <h2 className="text-3xl font-bold text-slate-100 flex items-center">
              <span className="text-teal-400 font-mono text-2xl mr-2">03.</span> Where I've Worked
            </h2>
            <div className="h-px bg-slate-700 flex-grow ml-4"></div>
          </div>

          <div className="space-y-12 max-w-4xl mx-auto">
            <ExperienceItem
              role="Software Engineer"
              company="Geoinformatics Research Center"
              period="10/2024 - 03/2025"
              description={[
                "Worked with geospatial data and mapping applications such as GeoServer and QGIS.",
                "Analyzed and designed geographic information systems (GIS) for efficient data management and visualization.",
                "Utilized FastAPI for high-performance backend services."
              ]}
            />

            <ExperienceItem
              role="Software Engineer"
              company="CMC Global"
              period="10/2023 - 10/2024"
              description={[
                "Architected high-performance backend services using Golang within a Microservices architecture.",
                "Implemented IAM and RBAC security frameworks.",
                "Optimized data retrieval with GraphQL and RESTful APIs.",
                "Developed automated reporting modules with complex Graph viewing.",
                "Programmed in Golang implementing Clean Architecture principles.",
                "Managed PostgreSQL database systems.",
                "Analyzed and proposed technical solutions in collaboration with clients."
              ]}
            />
            <ExperienceItem
              role="Intern"
              company="Hachitec Solution"
              period="10/2022 - 04/2023"
              description={[
                "Worked with Laravel and MVC models.",
                "Front-end development using ReactJS.",
                "Analyzed and designed user database management systems using MySQL."
              ]}
            />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex items-center mb-12">
            <h2 className="text-3xl font-bold text-slate-100 flex items-center">
              <span className="text-teal-400 font-mono text-2xl mr-2">04.</span> Featured Projects
            </h2>
            <div className="h-px bg-slate-700 flex-grow ml-4"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <ProjectCard
              title="Smart Notification Bell"
              role="Team Lead"
              tech={['Python', 'OpenCV', 'Deep Learning', 'WebSockets']}
              description="Designed an end-to-end architecture integrating Deep Learning models. Developed a high-accuracy Facial Recognition model and implemented real-time communication using WebSockets. Secured a high rank in the ICTU Startup Creativity Competition."
            />
            <ProjectCard
              title="Drowsiness Detection System"
              role="Researcher & Dev"
              tech={['Python', 'Computer Vision', 'Deep Learning', 'IoT']}
              description="Developed an AI-powered drowsiness detection system utilizing Computer Vision and IoT integration for automotive safety. I engineered a high-frequency Python backend optimized for embedded devices, enabling real-time driver monitoring. This project successfully bridged the gap between theory and practice, with findings published in the Journal of Science and Technology."
            />
            <ProjectCard
              title="Central Food Wholesales System"
              role="Backend Developer"
              tech={['Golang', 'Microservices', 'GraphQL', 'PostgreSQL']}
              description="A scalable retail system with complex reporting and security (IAM/RBAC). Optimized frontend data consumption via GraphQL."
            />
            {/* Placeholder for other projects */}
            <ProjectCard
              title="Pneumonia Detection AI"
              role="Researcher"
              tech={['Deep Learning', 'Image Augmentation', 'Medical Imaging']}
              description="Research on efficient Deep Learning-based Pneumonia Detection using Chest X-Ray Image Augmentation. (Published research)"
            />
          </div>
        </div>
      </section>

      {/* Publications Section */}
      <section id="publications" className="py-24 bg-slate-800/50">
        <div className="container mx-auto px-6">
          <div className="flex items-center mb-12">
            <h2 className="text-3xl font-bold text-slate-100 flex items-center">
              <span className="text-teal-400 font-mono text-2xl mr-2">05.</span> Publications
            </h2>
            <div className="h-px bg-slate-700 flex-grow ml-4"></div>
          </div>

          <div className="space-y-6">
            <PublicationItem
              year="2025"
              title="An Efficient Deep Learning-Based Pneumonia Detection Using Chest X-Ray Image Augmentation"
              publisher="Springer, Cham (ICCCI 2025)"
              link="https://doi.org/10.1007/978-3-032-10209-6_14"
            />
            <PublicationItem
              year="2025"
              title="A Hybrid Approach: Transformer and LSTM Combination for Text Summarization in Vietnamese"
              publisher="Springer, Cham (ICTA 2024)"
              link="https://doi.org/10.1007/978-3-031-80943-9_9"
            />
            <PublicationItem
              year="2024"
              title="Using LSTM deep learning model in stock price prediction"
              publisher="TNU Journal of Science and Technology"
              link="https://doi.org/10.34238/tnu-jst.11554"
            />
            <PublicationItem
              year="2023"
              title="Drowsiness detection system applied on car"
              publisher="TNU Journal of Science and Technology"
              link="https://doi.org/10.34238/tnu-jst.7498"
            />
          </div>
        </div>
      </section>

      {/* Honors Section */}
      <section id="honors" className="py-24">
        <div className="container mx-auto px-6">
          <div className="flex items-center mb-8">
            <h2 className="text-3xl font-bold text-slate-100 flex items-center">
              <span className="text-teal-400 font-mono text-2xl mr-2">06.</span> Honors & Awards
            </h2>
            <div className="h-px bg-slate-700 flex-grow ml-4"></div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start bg-slate-800 p-6 rounded hover:bg-slate-700 transition-colors">
              <Award className="text-teal-400 mt-1 mr-4 flex-shrink-0" size={24} />
              <div>
                <h4 className="text-xl font-bold text-slate-100">First Prize</h4>
                <p className="text-teal-400">ASEAN-INDIA Hackathon 2021</p>
              </div>
            </div>
            <div className="flex items-start bg-slate-800 p-6 rounded hover:bg-slate-700 transition-colors">
              <Award className="text-teal-400 mt-1 mr-4 flex-shrink-0" size={24} />
              <div>
                <h4 className="text-xl font-bold text-slate-100">Third Prize</h4>
                <p className="text-teal-400">ICTU 2021 Startup Creativity Competition</p>
              </div>
            </div>
            <div className="flex items-start bg-slate-800 p-6 rounded hover:bg-slate-700 transition-colors">
              <Award className="text-teal-400 mt-1 mr-4 flex-shrink-0" size={24} />
              <div>
                <h4 className="text-xl font-bold text-slate-100">Honorable Mention</h4>
                <p className="text-teal-400">ICTU 2022 Startup Creativity Competition</p>
              </div>
            </div>
            <div className="flex items-start bg-slate-800 p-6 rounded hover:bg-slate-700 transition-colors">
              <FileText className="text-teal-400 mt-1 mr-4 flex-shrink-0" size={24} />
              <div>
                <h4 className="text-xl font-bold text-slate-100">Certifications</h4>
                <p className="text-slate-400">Python (World Friend Korea), IELTS 5.0, APTIS B2</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-slate-900 text-center text-slate-400 text-sm">
        <div className="flex justify-center space-x-6 mb-4">
          <a href="https://github.com/ninhhv0012" className="hover:text-teal-400"><Github size={20} /></a>
          <a href="https://www.linkedin.com/in/ninhha0012/" className="hover:text-teal-400"><Linkedin size={20} /></a>
          <a href="mailto:ninhhv.work@gmail.com" className="hover:text-teal-400"><Mail size={20} /></a>
        </div>
        <p>Designed & Built by Van-Ninh Ha</p>
      </footer>

      {/* Back to Top Button */}
      {isScrolled && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 p-3 bg-teal-400 text-slate-900 rounded hover:bg-teal-300 transition-colors shadow-lg z-50"
        >
          <ChevronUp size={24} />
        </button>
      )}
    </div>
  );
};

// Sub-components for cleaner code
const SkillCard = ({ icon, title, skills }) => (
  <div className="bg-slate-800 p-6 rounded-lg hover:-translate-y-2 transition-transform duration-300 border border-slate-700 hover:border-teal-400/50">
    <div className="text-teal-400 mb-4">{icon}</div>
    <h3 className="text-xl font-bold text-slate-100 mb-4">{title}</h3>
    <ul className="space-y-2">
      {skills.map((skill, index) => (
        <li key={index} className="flex items-center text-slate-400 font-mono text-sm">
          <span className="text-teal-400 mr-2">▹</span> {skill}
        </li>
      ))}
    </ul>
  </div>
);

const ExperienceItem = ({ role, company, period, description }) => (
  <div className="border-l-2 border-slate-700 pl-8 relative pb-8 last:pb-0">
    <div className="absolute w-4 h-4 bg-slate-900 border-2 border-teal-400 rounded-full -left-[9px] top-1"></div>
    <h3 className="text-xl font-bold text-slate-100">{role} <span className="text-teal-400">@ {company}</span></h3>
    <p className="text-sm font-mono text-slate-400 mb-4">{period}</p>
    <ul className="space-y-2">
      {description.map((item, index) => (
        <li key={index} className="text-slate-400 relative pl-4 text-sm leading-relaxed">
          <span className="absolute left-0 text-teal-400">▹</span> {item}
        </li>
      ))}
    </ul>
  </div>
);

const ProjectCard = ({ title, role, tech, description }) => (
  <div className="bg-slate-800 p-6 rounded-lg group hover:bg-slate-750 transition-colors">
    <div className="flex justify-between items-start mb-4">
      <div>
        <h3 className="text-xl font-bold text-slate-100 group-hover:text-teal-400 transition-colors">{title}</h3>
        <p className="text-sm text-teal-400 font-mono">{role}</p>
      </div>
      <div className="flex gap-2 text-slate-400">
        <Code size={20} />
      </div>
    </div>
    <p className="text-slate-400 mb-6 text-sm leading-relaxed">{description}</p>
    <div className="flex flex-wrap gap-2">
      {tech.map((t, i) => (
        <span key={i} className="text-xs font-mono text-teal-400 bg-teal-400/10 px-2 py-1 rounded">
          {t}
        </span>
      ))}
    </div>
  </div>
);

const PublicationItem = ({ year, title, publisher, link }) => (
  <a href={link} target="_blank" rel="noreferrer" className="block p-6 bg-slate-800 rounded-lg hover:border-teal-400 border border-transparent transition-all group">
    <div className="flex flex-col md:flex-row md:items-center justify-between">
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-2">
          <BookOpen size={16} className="text-teal-400" />
          <span className="text-teal-400 font-mono text-sm">{year}</span>
        </div>
        <h3 className="text-lg font-bold text-slate-200 group-hover:text-teal-400 transition-colors mb-2">
          {title}
        </h3>
        <p className="text-slate-400 text-sm italic">{publisher}</p>
      </div>
      <div className="mt-4 md:mt-0 md:ml-6">
        <ExternalLink size={20} className="text-slate-500 group-hover:text-teal-400 transition-colors" />
      </div>
    </div>
  </a>
);

export default Portfolio;