import React from "react";

const Skills = () => {
  const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React.js",
    "Tailwind CSS",
    "Git & GitHub",
    "Responsive Design",
    "Bootstrap",
  ];

  return (
    <section className="min-h-screen bg-[#0d2025] text-white px-6 py-16 flex items-center justify-center">
      <div className="max-w-5xl w-full">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-10">
          My Skills
        </h2>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-5">
          {skills.map((skill) => (
            <div
              key={skill}
              className="bg-[#122a31] border border-[#1f3a42] rounded-xl p-4 text-center hover:scale-105 hover:border-cyan-400 transition-all duration-300 shadow-md"
            >
              <span className="text-sm md:text-base font-medium text-gray-200">
                {skill}
            
              </span>
            </div>
          ))}
        </div>

        {/* Footer Text */}
        <p className="text-center text-gray-500 mt-10 text-sm">
          Continuously improving my development skills 🚀
        </p>

      </div>
    </section>
  );
};

export default Skills;