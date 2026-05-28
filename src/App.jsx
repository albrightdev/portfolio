import React from 'react';
import { motion } from 'framer-motion';
import About from './components/About';
import Skills from './components/Skills';

function App() {
  // Array of project objects mapped to match your actual engineering profiles and real GitHub handle
  const projectsData = [
    {
      title: "Intelligent Loan Recommendation System for SACCOs",
      description: "An automated web application designed for SACCOs that leverages evaluation logic and machine learning concepts to analyze customer data and recommend optimized loan products.",
      tags: ["ASP.NET Core", "C#", "SQL Server", "Machine Learning"],
      githubUrl: "https://github.com/albrightdev", 
      liveUrl: "#"
    },
    {
      title: "Full-Stack E-Commerce Platform",
      description: "A comprehensive e-commerce layout allowing users to browse products, manage an interactive shopping cart, and complete secure purchases.",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB"],
      githubUrl: "https://github.com/albrightdev",
      liveUrl: "#"
    },
    {
      title: "Task Management Application",
      description: "A real-time project tracking application featuring state synchronization to help engineering teams organize tasks, track projects, and monitor milestones.",
      tags: ["Vue.js", "JavaScript", "Firebase", "UI Design"],
      githubUrl: "https://github.com/albrightdev",
      liveUrl: "#"
    }
  ];

  return (
    // Note: scroll-smooth has been added globally here to support fine-tuned native browser viewport transitions
    <div className="min-h-screen bg-slate-950 text-white font-sans antialiased selection:bg-cyan-500 selection:text-slate-950 scroll-smooth">

      {/* --- NAVBAR (Upgraded to a premium sticky blur layer) --- */}
      <nav className="fixed top-0 left-0 w-full bg-slate-950/80 backdrop-blur-md z-50 border-b border-slate-900">
        <div className="flex justify-between items-center px-8 py-5 max-w-6xl mx-auto">
          <h1 className="text-2xl font-extrabold text-cyan-400 tracking-tight">
            AlbrightDev
          </h1>
          <ul className="flex gap-6 sm:gap-8 text-sm font-medium text-slate-400">
            <li className="hover:text-cyan-400 transition cursor-pointer"><a href="#">Home</a></li>
            <li className="hover:text-cyan-400 transition cursor-pointer"><a href="#about">About</a></li>
            <li className="hover:text-cyan-400 transition cursor-pointer"><a href="#skills">Skills</a></li>
            <li className="hover:text-cyan-400 transition cursor-pointer"><a href="#projects">Projects</a></li>
          </ul>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <motion.section 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="flex flex-col items-center justify-center text-center pt-48 pb-32 px-6 max-w-4xl mx-auto"
      >
        <h1 className="text-5xl md:text-7xl font-extrabold mb-6 tracking-tight bg-gradient-to-r from-white via-slate-200 to-slate-400 bg-clip-text text-transparent">
          Hi, I'm Albright 👋
        </h1>

        <p className="text-lg md:text-xl text-slate-400 max-w-2xl leading-relaxed">
          Full-Stack Developer specializing in{' '}
          <span className="text-cyan-400 font-medium">ASP.NET Core</span>,{' '}
          <span className="text-purple-400 font-medium">Intelligent Systems</span>,{' '}
          and scalable financial architectures.
        </p>

        <a 
          href="#projects" 
          className="mt-8 bg-cyan-500 text-slate-950 font-semibold px-6 py-3 rounded-xl shadow-lg shadow-cyan-500/20 hover:bg-cyan-400 hover:shadow-cyan-400/40 transition-all duration-300 transform hover:-translate-y-0.5"
        >
          View Projects
        </a>
      </motion.section>

      {/* --- ABOUT SECTION --- */}
      <About />

      {/* --- SKILLS SECTION --- */}
      <Skills />

      {/* --- PROJECTS SECTION --- */}
      <section id="projects" className="py-20 bg-slate-900 border-t border-slate-800">
        <div className="max-w-6xl mx-auto px-4">
          
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold inline-block border-b-4 border-cyan-400 pb-2">
              Featured Projects
            </h2>
            <p className="text-slate-400 mt-4 max-w-xl mx-auto">
              A curated look into architectures I've designed, ranging from automated financial pipelines to machine learning tools.
            </p>
          </div>

          {/* Grid Layout Container */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projectsData.map((project, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-slate-950 rounded-2xl border border-slate-800 p-6 flex flex-col justify-between hover:border-cyan-500/50 transition-all duration-300"
              >
                <div>
                  <h3 className="text-xl font-bold text-slate-100 mb-3 group-hover:text-cyan-400">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed mb-6">
                    {project.description}
                  </p>

                  {/* Render technology pill tags dynamically */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, tagIndex) => (
                      <span 
                        key={tagIndex} 
                        className="text-xs font-semibold px-2.5 py-1 bg-slate-900 border border-slate-800 text-cyan-400 rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* --- ACTION LINK BUTTONS --- */}
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-900">
                  
                  {/* Render the GitHub button cleanly if the url is active and valid */}
                  {project.githubUrl !== "#" && (
                    <a 
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-sm font-medium text-slate-300 hover:text-cyan-400 transition-colors"
                    >
                      <svg className="w-4 h-4 text-slate-400 hover:text-cyan-400" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.07 2.91.83.1-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.1.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
                      </svg>
                      View Code
                    </a>
                  )}
                  
                  {/* Dynamic switch rendering project deployment link status */}
                  {project.liveUrl !== "#" ? (
                    <a 
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      Live Demo &rarr;
                    </a>
                  ) : (
                    <span className="text-xs font-medium text-slate-500 italic">
                      Case study pending
                    </span>
                  )}
                </div>

              </motion.div>
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}

export default App;