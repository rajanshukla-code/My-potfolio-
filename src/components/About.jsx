import {
  FaReact,
  FaLaptopCode,
  FaPaintBrush,
  FaRocket,
} from "react-icons/fa";

const cards = [
  {
    icon: FaReact,
    iconClass: "text-cyan-400",
    title: "Frontend",
    desc: "React.js, JavaScript, Tailwind CSS",
  },
  {
    icon: FaPaintBrush,
    iconClass: "text-pink-400",
    title: "UI / UX",
    desc: "Responsive Design, Clean Interface",
  },
  {
    icon: FaLaptopCode,
    iconClass: "text-yellow-400",
    title: "Problem Solving",
    desc: "Writing clean, reusable and scalable code.",
  },
  {
    icon: FaRocket,
    iconClass: "text-purple-400",
    title: "Learning",
    desc: "Continuously improving my skills and exploring new technologies.",
  },
];

const cardClass =
  "bg-white/5 backdrop-blur-lg border border-white/10 rounded-2xl p-8 text-center hover:-translate-y-3 hover:border-cyan-400 transition duration-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.25)]";

const About = () => {
  return (
    <section className="relative overflow-hidden min-h-screen flex items-center justify-center bg-[#081b29] text-white px-6 py-20">
      {/* Background Blur */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-purple-600/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-500/20 blur-[120px] rounded-full"></div>

      <div className="relative max-w-6xl w-full">
        {/* Heading */}
        <div className="text-center mb-14">
          <p className="uppercase tracking-widest text-cyan-400">
            Get To Know Me
          </p>

          <h2 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mt-2">
            About Me
          </h2>

          <p className="max-w-3xl mx-auto text-gray-400 mt-6 leading-8">
            I'm <span className="text-cyan-400 font-semibold">Rajan Shukla</span>,
            a passionate Frontend Developer who enjoys building responsive,
            modern and user-friendly web applications using React.js,
            JavaScript and Tailwind CSS.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cards.map(({ icon: Icon, iconClass, title, desc }) => (
            <div key={title} className={cardClass}>
              <Icon className={`text-5xl mx-auto mb-5 ${iconClass}`} />

              <h3 className="font-bold text-xl mb-3">
                {title}
              </h3>

              <p className="text-gray-400 text-sm">
                {desc}
              </p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <p className="text-center text-gray-400 mt-10">
          Always learning, always building better experiences.
        </p>
      </div>
    </section>
  );
};

export default About;