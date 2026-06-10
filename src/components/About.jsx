const About = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 bg-[#0d2025] text-white">
      
      <div className="max-w-3xl w-full bg-[#122a31] p-8 md:p-12 rounded-2xl shadow-lg border border-[#1f3a42]">
        
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
          About Me
        </h2>

        {/* Intro text */}
        <p className="text-gray-300 text-base md:text-lg leading-relaxed text-center">
          I am a passionate <span className="text-cyan-400 font-semibold">React Developer </span> 
          focused on building responsive, high-performance and modern web applications.
        </p>

        {/* Skills highlight */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
          
          <div className="p-4 bg-[#0f1f24] rounded-xl border border-[#1f3a42] hover:scale-105 transition">
            <h3 className="font-semibold text-cyan-400">Frontend</h3>
            <p className="text-sm text-gray-400 mt-1">React, JavaScript, Tailwind</p>
          </div>

          <div className="p-4 bg-[#0f1f24] rounded-xl border border-[#1f3a42] hover:scale-105 transition">
            <h3 className="font-semibold text-cyan-400">UI/UX</h3>
            <p className="text-sm text-gray-400 mt-1">Responsive Design, Clean UI</p>
          </div>

          <div className="p-4 bg-[#0f1f24] rounded-xl border border-[#1f3a42] hover:scale-105 transition">
            <h3 className="font-semibold text-cyan-400">Learning</h3>
            <p className="text-sm text-gray-400 mt-1">World Class React development </p>
          </div>

        </div>

        {/* Footer line */}
        <p className="text-center text-gray-500 mt-8 text-sm">
          Always learning, always building 🚀
        </p>

      </div>
    </section>
  );
};

export default About;