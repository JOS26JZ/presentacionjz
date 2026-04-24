'use client';

import { useState } from 'react';
import { Menu, X, ExternalLink, Mail, Linkedin, Github, MessageCircle } from 'lucide-react';

export default function Portfolio() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setIsMenuOpen(false);
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="bg-background min-h-screen text-foreground">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center font-bold text-background">
                JZ
              </div>
              <span className="font-bold text-lg hidden sm:inline">Jose Zelada</span>
            </div>

            {/* Desktop Menu */}
            <nav className="hidden md:flex gap-8">
              {['Sobre Mí', 'Experiencia', 'Proyectos', 'Educación', 'Certificaciones', 'Contacto'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))}
                  className="text-sm hover:text-accent transition-colors"
                >
                  {item}
                </button>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <nav className="md:hidden mt-4 flex flex-col gap-3">
              {['Sobre Mí', 'Experiencia', 'Proyectos', 'Educación', 'Certificaciones', 'Contacto'].map((item) => (
                <button
                  key={item}
                  onClick={() => scrollToSection(item.toLowerCase().replace(' ', '-'))}
                  className="text-sm hover:text-accent transition-colors text-left py-2"
                >
                  {item}
                </button>
              ))}
            </nav>
          )}
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background via-background to-background/50 py-20 sm:py-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-6">
            <div className="w-24 h-24 rounded-full bg-accent/20 border-2 border-accent mx-auto flex items-center justify-center">
              <span className="text-4xl font-bold text-accent">JZ</span>
            </div>
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold">Jose Javier Zelada</h1>
              <p className="text-xl sm:text-2xl text-muted-foreground">
                Desarrollador Web Junior
              </p>
            </div>
            <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Especializado en HTML, CSS, JavaScript y SQL. Apasionado por crear soluciones web elegantes y funcionales con experiencia en bases de datos.
            </p>
            <div className="flex flex-wrap gap-3 justify-center pt-4">
              <button className="px-6 py-3 bg-accent text-background font-semibold rounded hover:bg-accent/90 transition-colors">
                Ver Proyectos
              </button>
              <button
                onClick={() => scrollToSection('contacto')}
                className="px-6 py-3 border border-accent text-accent font-semibold rounded hover:bg-accent/10 transition-colors"
              >
                Contactarme
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre Mí */}
      <section id="sobre-mí" className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-bold">Sobre Mí</h2>
            <div className="w-12 h-1 bg-accent rounded"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Soy un desarrollador web junior con pasión por aprender nuevas tecnologías y crear soluciones innovadoras. Actualmente estoy cursando Ingeniería en Sistemas en la Universidad del Occidente.
              </p>
              <p>
                Mi enfoque principal está en el desarrollo frontend con HTML, CSS y JavaScript, combinado con sólidos conocimientos en bases de datos SQL y gestión de datos.
              </p>
              <p>
                Siempre busco mejorar mis habilidades y contribuir a proyectos que generen un impacto positivo.
              </p>
            </div>
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-foreground mb-3">Habilidades Técnicas</h3>
                <div className="space-y-3">
                  {[
                    { skill: 'HTML5', level: 'avanzado' },
                    { skill: 'CSS3', level: 'avanzado' },
                    { skill: 'JavaScript', level: 'intermedio' },
                    { skill: 'SQL', level: 'intermedio' },
                    { skill: 'React', level: 'intermedio' },
                    { skill: 'PHP', level: 'básico' },
                    { skill: '.NET', level: 'básico' },
                    { skill: 'C#', level: 'básico' },
                    { skill: 'FIAC', level: 'básico' },
                    { skill: 'Terminal', level: 'intermedio' }
                  ].map(({ skill, level }) => {
                    const levelColors = {
                      avanzado: 'bg-green-500/20 border-green-500/50 text-green-400',
                      intermedio: 'bg-yellow-500/20 border-yellow-500/50 text-yellow-400',
                      básico: 'bg-red-500/20 border-red-500/50 text-red-400'
                    };
                    const levelLabel = {
                      avanzado: '●●● Avanzado',
                      intermedio: '●● Intermedio',
                      básico: '● Básico'
                    };
                    return (
                      <div key={skill} className="flex items-center justify-between">
                        <span className="text-muted-foreground">{skill}</span>
                        <span className={`text-xs px-3 py-1 rounded-full border ${levelColors[level]}`}>
                          {levelLabel[level]}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-3">Ubicación</h3>
                <p className="text-muted-foreground">Guatemala, Guatemala</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experiencia */}
      <section id="experiencia" className="py-16 sm:py-24 bg-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-bold">Experiencia</h2>
            <div className="w-12 h-1 bg-accent rounded"></div>
          </div>
          <div className="space-y-6">
            {[
              {
                title: 'Administrador de Base de Datos',
                company: 'Celltech',
                period: 'Feb. 2025 - Actualidad',
                description: 'Gestión y validación de datos en bases de datos, análisis de información para detectar inconsistencias y mejorar procesos.',
                skills: ['Microsoft Excel', 'Oracle Database']
              },
              {
                title: 'Reclutador',
                company: '[247].ai',
                period: 'Sept. 2024 - Oct. 2024',
                description: 'Práctica en call center en reclutamiento, paperería y recepción durante 2 meses.'
              }
            ].map((job, index) => (
              <div key={index} className="border border-border rounded-lg p-6 hover:border-accent/50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold">{job.title}</h3>
                    <p className="text-accent">{job.company}</p>
                  </div>
                  <span className="text-sm text-muted-foreground">{job.period}</span>
                </div>
                <p className="text-muted-foreground mb-3">{job.description}</p>
                {job.skills && (
                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill) => (
                      <span key={skill} className="text-xs bg-accent/10 text-accent px-2 py-1 rounded">
                        {skill}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proyectos */}
      <section id="proyectos" className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-bold">Proyectos</h2>
            <div className="w-12 h-1 bg-accent rounded"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Mi primera pagina de presentacion',
                description: 'Desarrollo de una aplicación web completamente responsive con diseño moderno usando HTML, CSS y JavaScript.',
                technologies: ['HTML5', 'CSS3', 'JavaScript'],
                link: '#'
              },
              {
                title: 'Sistema de Gestión de Datos',
                description: 'Sistema de administración de base de datos con interfaz intuitiva para consultar y validar información.',
                technologies: ['SQL', 'PHP', 'MySQL'],
                link: '#'
              },
              {
                title: 'Dashboard Analítico',
                description: 'Dashboard interactivo para visualización de datos con gráficos y análisis en tiempo real.',
                technologies: ['JavaScript', 'React', 'SQL'],
                link: '#'
              },
              {
                title: 'Portafolio Personal',
                description: 'Sitio web responsive para presentación profesional con navegación fluida y diseño elegante.',
                technologies: ['HTML5', 'CSS3', 'React'],
                link: '#'
              }
            ].map((project, index) => (
              <div key={index} className="border border-border rounded-lg p-6 hover:border-accent/50 transition-all hover:shadow-lg hover:shadow-accent/10">
                <div className="w-full h-40 bg-muted rounded-lg mb-4 flex items-center justify-center border border-border">
                  <span className="text-muted-foreground">Área para video o imagen</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.map((tech) => (
                    <span key={tech} className="text-xs bg-accent/10 text-accent px-2 py-1 rounded">
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  className="inline-flex items-center gap-2 text-accent hover:text-accent/80 transition-colors font-semibold"
                >
                  Ver Proyecto
                  <ExternalLink size={16} />
                </a>
              </div>
            ))}
          </div>
          <div className="bg-muted border border-border rounded-lg p-6 text-center">
            <p className="text-muted-foreground mb-4">
              ¿Tienes un proyecto en mente? Me encantaría colaborar contigo.
            </p>
            <button
              onClick={() => scrollToSection('contacto')}
              className="px-6 py-2 bg-accent text-background font-semibold rounded hover:bg-accent/90 transition-colors"
            >
              Conversemos
            </button>
          </div>
        </div>
      </section>

      {/* Educación */}
      <section id="educación" className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-bold">Educación</h2>
            <div className="w-12 h-1 bg-accent rounded"></div>
          </div>
          <div className="space-y-6">
            {[
              {
                degree: 'Master of Computer Applications - MCA',
                school: 'Liceo Canadiense',
                period: 'Ene. 2023 - Oct. 2024',
                status: 'Completado',
                skills: ['Adobe Creative Suite', 'Microsoft Office']
              },
              {
                degree: 'Master of Computer Applications - MCA',
                school: 'Universidad del Occidente',
                period: 'Ene. 2025 - Actualidad',
                status: 'En progreso (3er semestre)',
                skills: ['Adobe Creative Suite', 'HTML5', 'Aptitudes adicionales']
              }
            ].map((edu, index) => (
              <div key={index} className="border border-border rounded-lg p-6 hover:border-accent/50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-lg font-semibold">{edu.degree}</h3>
                    <p className="text-accent">{edu.school}</p>
                  </div>
                  <span className="text-sm text-muted-foreground">{edu.period}</span>
                </div>
                <p className="text-muted-foreground mb-3">{edu.status}</p>
                <div className="flex flex-wrap gap-2">
                  {edu.skills.map((skill) => (
                    <span key={skill} className="text-xs bg-accent/10 text-accent px-2 py-1 rounded">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certificaciones */}
      <section id="certificaciones" className="py-16 sm:py-24 bg-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-bold">Certificaciones</h2>
            <div className="w-12 h-1 bg-accent rounded"></div>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                title: 'Curso de Creación de Páginas Web con v0',
                org: 'Platzi',
                date: 'Abr. 2026',
                skill: 'Vercel v0'
              },
              {
                title: 'Curso de Fundamentos de Bases de Datos',
                org: 'Platzi',
                date: 'Abr. 2026',
                skill: 'SQL, Bases de datos'
              },
              {
                title: 'Curso de Fundamentos de JavaScript',
                org: 'Platzi',
                date: 'Abr. 2026',
                skill: 'JavaScript, Pruebas API'
              },
              {
                title: 'Curso Práctico de HTML y CSS',
                org: 'Platzi',
                date: 'Mar. 2026',
                skill: 'CSS Flexbox, HTML'
              },
              {
                title: 'Curso Práctico de Frontend Developer',
                org: 'Platzi',
                date: 'Mar. 2026',
                skill: 'CSS Flexbox, Desarrollo frontend'
              },
              {
                title: 'Excel Intermedio',
                org: 'Santander',
                date: 'Abr. 2026',
                skill: 'Microsoft Excel'
              }
            ].map((cert, index) => (
              <div key={index} className="border border-border rounded-lg p-6 hover:border-accent/50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="w-10 h-10 rounded bg-accent/20 flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                  </div>
                  <ExternalLink size={16} className="text-accent cursor-pointer hover:text-accent/80" />
                </div>
                <h3 className="font-semibold mb-2">{cert.title}</h3>
                <p className="text-sm text-accent mb-2">{cert.org}</p>
                <p className="text-xs text-muted-foreground mb-3">{cert.date}</p>
                <span className="text-xs bg-accent/10 text-accent px-2 py-1 rounded">
                  {cert.skill}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="py-16 sm:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="space-y-2">
            <h2 className="text-3xl sm:text-4xl font-bold">Contacto</h2>
            <div className="w-12 h-1 bg-accent rounded"></div>
          </div>
          <div className="bg-muted border border-border rounded-lg p-8 sm:p-12">
            <p className="text-lg text-muted-foreground mb-8 text-center">
              Me interesa colaborar en proyectos innovadores. Contáctame:
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="https://wa.me/50241962542"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-green-500 text-white font-semibold rounded hover:bg-green-600 transition-colors"
              >
                <MessageCircle size={20} />
                WhatsApp
              </a>
              <a
                href="mailto:fraces520@gmail.com"
                className="flex items-center gap-2 px-4 py-2 bg-red-500 text-white font-semibold rounded hover:bg-red-600 transition-colors"
              >
                <Mail size={20} />
                Email
              </a>
              <a
                href="https://www.linkedin.com/in/jose-javier-zelada-mendez-15a031260/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white font-semibold rounded hover:bg-blue-700 transition-colors"
              >
                <Linkedin size={20} />
                LinkedIn
              </a>
              <a
                href="https://github.com/JOS26JZ"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 border border-accent text-accent font-semibold rounded hover:bg-accent/10 transition-colors"
              >
                <Github size={20} />
                GitHub
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted border-t border-border py-8">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-muted-foreground">
          <p>© 2026 Jose Zelada. Todos los derechos reservados.</p>
        </div>
      </footer>
    </div>
  );
}
