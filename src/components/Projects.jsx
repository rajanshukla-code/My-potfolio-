import { FaExternalLinkAlt } from "react-icons/fa";

const projects = [
  {
    title: "E-commerce App",
    live: "https://capable-stardust-65003d.netlify.app/",
    github: "https://github.com/contactrajanshukla-career/E-commerce",
    desc: "A responsive E-Commerce project built using React, covering core React concepts with a user-friendly interface that adapts to all device sizes.",
    tech: ["React", "API", "CSS", "Search Engine"],
  },
  {
    title: "Movie Search App",
    live: "https://clinquant-sfogliatella-f12f6b.netlify.app/",
    github: "https://github.com/yourusername/movie-search",
    desc: "A responsive movie search application built with React and Movie API featuring fast search and modern UI.",
    tech: ["React", "API", "CSS", "Search Engine"],
  },
  {
    title: "Amazon Clone",
    live: "https://spectacular-amazonbyrajanshukla.netlify.app/",
    github: "https://github.com/yourusername/amazon-clone",
    desc: "A modern Amazon landing page clone with responsive layout and clean design.",
    tech: ["HTML5", "CSS"],
  },
  {
    title: "React Tailwind Project",
    live: "https://cosmic-griffin-a8ae68.netlify.app/",
    github: "https://github.com/yourusername/react-tailwind",
    desc: "Modern landing page built with React and Tailwind CSS using reusable components.",
    tech: ["React", "Tailwind CSS"],
  },
];

const cardClass =
  "bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl overflow-hidden hover:-translate-y-2 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(34,211,238,0.25)] transition-all duration-300";

const Projects = () => {
  return (
    <section
      id="projects"
      className="relative overflow-hidden min-h-screen bg-[#081b29] text-white py-20 px-6"
    >
      {/* Background Blur */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-purple-600/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-500/20 blur-[120px] rounded-full" />

      <div className="relative max-w-7xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <p className="uppercase tracking-widest text-cyan-400">
            Portfolio
          </p>

          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent mt-2">
            Featured Projects
          </h2>

          <p className="text-gray-400 mt-5 max-w-2xl mx-auto">
            Here are some of my recent projects showcasing my frontend
            development skills and passion for building modern web
            applications.
          </p>
        </div>

        {/* Projects */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.title} className={cardClass}>
              {/* Placeholder */}
              <div className="h-52 flex items-center justify-center text-2xl font-bold">
                {project.title}
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-cyan-400">
                  {project.title}
                </h3>

                <p className="text-gray-400 mt-4 leading-7">
                  {project.desc}
                </p>

                {/* Tech */}
                <div className="flex flex-wrap gap-2 mt-5">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 text-sm rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Button */}
                <div className="flex gap-4 mt-8">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-full bg-gradient-to-r from-purple-600 to-cyan-500 hover:scale-105 transition duration-300"
                  >
                    <FaExternalLinkAlt />
                    Open Live Link
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;