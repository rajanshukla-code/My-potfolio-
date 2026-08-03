import React from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJsSquare,
  FaReact,
  FaBootstrap,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import { SiRedux } from "react-icons/si";
import { RiTailwindCssFill } from "react-icons/ri";
import { MdDevices } from "react-icons/md";

const Skills = () => {
  const skills = [
    {
      name: "HTML5",
      icon: <FaHtml5 className="text-orange-500 text-5xl" />,
    },
    {
      name: "CSS3",
      icon: <FaCss3Alt className="text-blue-500 text-5xl" />,
    },
    {
      name: "JavaScript",
      icon: <FaJsSquare className="text-yellow-400 text-5xl" />,
    },
    {
      name: "React.js",
      icon: (
        <FaReact className="text-cyan-400 text-5xl animate-spin slow-spin" />
      ),
    },
    {
      name: "Redux",
      icon: <SiRedux className="text-violet-500 text-5xl" />,
    },
    {
      name: "Tailwind CSS",
      icon: <RiTailwindCssFill className="text-sky-400 text-5xl" />,
    },
    {
      name: "Git",
      icon: <FaGitAlt className="text-red-500 text-5xl" />,
    },
    {
      name: "GitHub",
      icon: <FaGithub className="text-white text-5xl" />,
    },
    {
      name: "Responsive Design",
      icon: <MdDevices className="text-green-400 text-5xl" />,
    },
    {
      name: "Bootstrap",
      icon: <FaBootstrap className="text-purple-500 text-5xl" />,
    },
  ];

  return (
    <section className="relative overflow-hidden min-h-screen bg-[#081b29] text-white py-24 px-6">
      {/* Blur Background */}
      <div className="absolute w-80 h-80 bg-purple-700/20 rounded-full blur-[120px] top-0 left-0"></div>
      <div className="absolute w-80 h-80 bg-cyan-500/20 rounded-full blur-[120px] bottom-0 right-0"></div>

      <div className="max-w-7xl mx-auto relative">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="text-cyan-400 uppercase tracking-widest mb-2">
            What I Use
          </p>

          <h2 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
            My Skills
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto leading-8">
            Technologies and tools I use to build modern, responsive and
            user-friendly web applications.
          </p>
        </div>

        {/* Skill Cards */}
        <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="group bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-3 hover:border-cyan-400 hover:shadow-[0_0_35px_rgba(34,211,238,0.25)]"
            >
              <div className="mb-6 group-hover:scale-125 transition duration-300">
                {skill.icon}
              </div>

              <h3 className="text-xl font-semibold">{skill.name}</h3>

              <p className="text-gray-400 mt-2 text-sm">
                Modern Web Development
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Text */}
        <div className="text-center mt-20">
          <p className="text-lg text-gray-300">
             Always learning new technologies and improving my development
            skills.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Skills;