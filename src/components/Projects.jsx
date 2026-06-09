const Projects = () => {
  const projects = [
    {
      title: "Movie Search App",
      link: "https://lively-moviesearchbyrajan.netlify.app/",
      desc: "Search movies using API with responsive UI.",
      tech: "React, API, CSS",
    },
    {
      title: "Amazon Clone",
      link: "https://spectacular-amazonbyrajanshukla.netlify.app/",
      desc: "E-commerce UI clone with modern layout.",
      tech: "React, Tailwind CSS",
    },
    {
      title: "React Tailwind Project",
      link: "https://cosmic-griffin-a8ae68.netlify.app/",
      desc: "Modern UI project built with Tailwind CSS.",
      tech: "React, Tailwind CSS",
    },
  ];

  return (
    <section
      id="projects"
      className="min-h-screen bg-[#0d2025] text-white px-6 py-16 flex justify-center"
    >
      <div className="max-w-6xl w-full">

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          My Projects
        </h2>

        {/* Sub text */}
        <p className="text-center text-gray-400 mb-12 text-sm md:text-base">
          All projects are fully responsive across all devices 📱💻
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-[#122a31] border border-[#1f3a42] rounded-2xl p-6 
                         hover:scale-105 hover:border-cyan-400 hover:shadow-cyan-500/20
                         transition-all duration-300 shadow-lg flex flex-col justify-between"
            >

              {/* Title */}
              <h3 className="text-xl font-semibold mb-2 text-cyan-400">
                {project.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm mb-4 leading-relaxed">
                {project.desc}
              </p>

              {/* Tech badge */}
              <div className="text-xs text-gray-500 mb-6">
                <span className="bg-[#0f1f24] px-2 py-1 rounded-md border border-[#1f3a42]">
                  {project.tech}
                </span>
              </div>

              {/* Button */}
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-block text-center px-4 py-2 bg-cyan-500 text-black font-medium rounded-full hover:bg-cyan-600 transition"
              >
                View Live →
              </a>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;