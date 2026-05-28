import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-20 bg-slate-900 text-white overflow-hidden">
      {/* Container wrapper for centering and padding */}
      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT COLUMN: Animated Text Bio matching your real profile summary */}
        <motion.div
          // Starts invisible and 50 pixels to the left
          initial={{ opacity: 0, x: -50 }}
          // Animate to fully visible and original position when in view
          whileInView={{ opacity: 1, x: 0 }}
          // Controls the speed and feel of the animation
          transition={{ duration: 0.8, ease: "easeOut" }}
          // Ensures the animation only plays once per page load
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-4xl font-bold border-b-4 border-cyan-400 inline-block pb-2">
            About Me
          </h2>
          <p className="text-slate-300 text-lg leading-relaxed">
            Hi, I'm a motivated and detail-oriented Full-Stack Developer with experience in 
            developing scalable web applications using Python, Flask, JavaScript, React.js, 
            ASP.NET Core MVC, and Node.js. 
          </p>
          <p className="text-slate-300 text-lg leading-relaxed">
            Combined with practical technical expertise in network installations and fintech software 
            infrastructure, I am deeply passionate about building efficient, reliable, and user-friendly 
            technical solutions to solve real-world problems[cite: 6].
          </p>
        </motion.div>

        {/* RIGHT COLUMN: Interactive Card for Education & Core Strengths */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }} // Slight delay for staggered look
          viewport={{ once: true }}
          className="relative bg-slate-800 p-8 rounded-2xl border border-slate-700 shadow-xl space-y-6"
        >
          <div className="absolute top-0 right-0 bg-cyan-500 text-slate-950 text-xs uppercase tracking-widest font-extrabold px-3 py-1 rounded-bl-xl rounded-tr-xl">
            Profile Matrix
          </div>

          {/* Education Sub-section */}
          <div>
            <h3 className="text-xl font-bold text-cyan-400 mb-3">Education</h3>
            <div className="space-y-3">
              <div className="border-l-2 border-cyan-400 pl-3">
                <h4 className="text-sm font-bold text-slate-200">BSc. Computer Science</h4>
                <p className="text-xs text-slate-400">Mama Ngina University College (Apr 2026) [cite: 37]</p>
              </div>
              <div className="border-l-2 border-cyan-400 pl-3">
                <h4 className="text-sm font-bold text-slate-200">Cert. Software Engineering</h4>
                <p className="text-xs text-slate-400">Moringa School (Sept 2023 – Feb 2024) [cite: 38]</p>
              </div>
            </div>
          </div>

          <hr className="border-slate-700" />

          {/* Focus Areas Sub-section */}
          <div>
            <h3 className="text-xl font-bold text-cyan-400 mb-3">Focus Areas</h3>
            <ul className="space-y-2.5 text-slate-300 text-sm">
              <li className="flex items-center gap-2">
                <span className="text-cyan-400">✔</span> Full-Stack Web Applications 
              </li>
              <li className="flex items-center gap-2">
                <span className="text-cyan-400">✔</span> FinTech Software Infrastructure [cite: 6]
              </li>
              <li className="flex items-center gap-2">
                <span className="text-cyan-400">✔</span> Network Installations & Configuration [cite: 6, 12]
              </li>
              <li className="flex items-center gap-2">
                <span className="text-cyan-400">✔</span> Agile Development & Debugging [cite: 13]
              </li>
            </ul>
          </div>
        </motion.div>

      </div>
    </section>
  );
};

export default About;