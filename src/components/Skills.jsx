import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  // Completely updated array to include all core competencies from your resume
  const technicalSkills = [
    { name: 'React.js / Vue.js', category: 'Frontend', color: 'from-cyan-500 to-blue-500' },
    { name: 'Tailwind CSS / HTML5 / CSS3', category: 'UI & Design', color: 'from-teal-400 to-cyan-500' },
    { name: 'C# / ASP.NET Core MVC', category: 'Backend & APIs', color: 'from-purple-600 to-cyan-500' },
    { name: 'Flask / Node.js / Express.js', category: 'Server Runtimes', color: 'from-green-500 to-emerald-600' },
    { name: 'SQL Server / MySQL', category: 'Relational Data', color: 'from-orange-500 to-amber-500' },
    { name: 'MongoDB / Firebase', category: 'NoSQL & Cloud Data', color: 'from-green-400 to-yellow-500' },
    { name: 'Python / Java / JavaScript', category: 'Languages', color: 'from-yellow-400 to-blue-600' },
    { name: 'Internet Install & Config', category: 'Network Infrastructure', color: 'from-red-500 to-pink-500' },
    { name: 'Git / GitHub / VS Code / JIRA', category: 'Tools & Agility', color: 'from-slate-500 to-slate-700' }
  ];

  // Framer Motion variant configuration for staggering the cards
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08 // Fast, snappy 0.08s delay domino cascade
      }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <section id="skills" className="py-20 bg-slate-950 text-white">
      <div className="max-w-6xl mx-auto px-4 text-center">
        
        {/* Section Heading — Standardized to Cyan branding theme */}
        <h2 className="text-4xl font-bold mb-12 inline-block border-b-4 border-cyan-400 pb-2">
          Technical Toolkit
        </h2>

        {/* Skill Cards Grid Container */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6"
        >
          {technicalSkills.map((skill, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              // Interactive Hover Animation matching original mechanics
              whileHover={{ 
                scale: 1.05, 
                rotateZ: 0.5,
                boxShadow: "0px 10px 30px rgba(34, 211, 238, 0.15)" // Glow adjusted to soft cyan tint
              }}
              whileTap={{ scale: 0.98 }}
              className="bg-slate-900 p-6 rounded-xl border border-slate-800 flex flex-col justify-between items-start text-left group cursor-pointer transition-colors duration-300 hover:border-cyan-500/50"
            >
              <div>
                {/* Categorization tag switched from indigo text tracking to cyan */}
                <span className="text-xs uppercase tracking-widest text-cyan-400 font-semibold">
                  {skill.category}
                </span>
                <h3 className="text-xl font-bold mt-1 text-slate-100 group-hover:text-white transition-colors">
                  {skill.name}
                </h3>
              </div>
              
              {/* Dynamic Bottom Accent Line matching the skill's specific color track */}
              <div className={`h-1.5 w-12 rounded-full mt-6 bg-gradient-to-r ${skill.color} transition-all duration-300 group-hover:w-full`} />
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default Skills;