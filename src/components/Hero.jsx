import myPic from "./my_pic.jpg";
import resume from "./RAJAN SHUKLA.pdf";
import {FaGithub, FaLinkedin, FaDownload, FaEnvelope} from "react-icons/fa";

const Hero = ({ darkMode }) => {
  const textColor = darkMode ? "text-gray-300" : "text-gray-700";
  const subTextColor = darkMode ? "text-gray-400" : "text-gray-600";

  const primaryBtn =
    "px-7 py-3 rounded-full bg-purple-600 hover:bg-purple-700 transition font-semibold shadow-lg shadow-purple-700/40";

  const secondaryBtn =
    "px-7 py-3 rounded-full border border-purple-500 hover:bg-purple-600 transition flex items-center gap-2";

  const ecommerceLink =
    "https://capable-stardust-65003d.netlify.app/";
  const githubLink =
    "https://github.com/contactrajanshukla-career";
  const linkedinLink =
    "https://www.linkedin.com/in/rajan-shukla-7b39a7332/";
  const email = "contact.rajanshuklainfo@gmail.com";

  return (
    <section
      className={`min-h-screen flex items-center py-12 ${
        darkMode
          ? "bg-[#081b29] text-white"
          : "bg-gray-50 text-black"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="flex justify-center order-1 md:order-2">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-purple-600 blur-3xl opacity-40 animate-pulse"></div>

              <img
                src={myPic}
                alt="Rajan Shukla"
                loading="eager"
                decoding="async"
                className="relative w-64 h-64 sm:w-72 sm:h-72 md:w-96 md:h-96 rounded-full object-cover border-4 border-purple-500 shadow-2xl hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>

          {/* Content */}
          <div className="order-2 md:order-1 text-center md:text-left">
            <p className={`text-lg mb-3 ${subTextColor}`}>
              Hello, I'm
            </p>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight bg-gradient-to-r from-purple-500 to-cyan-400 bg-clip-text text-transparent">
              Rajan Shukla
            </h1>

            <h2 className="text-2xl md:text-3xl font-semibold mt-5">
              Frontend Developer
            </h2>

            <p className={`mt-6 leading-8 max-w-xl mx-auto md:mx-0 ${textColor}`}>
              I build fast, responsive and modern web applications using
              React.js, JavaScript and modern UI technologies. Passionate
              about creating beautiful user experiences and continuously
              learning new technologies.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap justify-center md:justify-start gap-5 mt-8">
              <a
                href={ecommerceLink}
                target="_blank"
                rel="noopener noreferrer"
                className={primaryBtn}
              >
                E-Commerce Project
              </a>

<a
  href={resume}
  download="RAJAN SHUKLA.pdf"
  className={secondaryBtn}
>
  <FaDownload />
  Resume
</a>
            </div>

            {/* Social Icons */}
            <div className="flex justify-center md:justify-start gap-6 mt-10 text-2xl">
              <a
                href={githubLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
              >
                <FaGithub className="hover:text-purple-500 hover:scale-110 transition-transform" />
              </a>

              <a
                href={linkedinLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="hover:text-purple-500 hover:scale-110 transition-transform" />
              </a>

              <a
                href={`mailto:${email}`}
                aria-label="Email"
              >
                <FaEnvelope className="hover:text-purple-500 hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;