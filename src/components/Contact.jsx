import {
  FaEnvelope,
  FaPhoneAlt,
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

const contactInfo = [
  {
    title: "Email",
    value: "contact.rajanshuklainfo@gmail.com",
    href: "mailto:contact.rajanshuklainfo@gmail.com",
    icon: <FaEnvelope />,
    iconBg: "bg-cyan-500/10",
    iconColor: "text-cyan-400",
  },
  {
    title: "Phone",
    value: "+91 6387542687",
    href: "tel:6387542687",
    icon: <FaPhoneAlt />,
    iconBg: "bg-purple-500/10",
    iconColor: "text-purple-400",
  },
];

const Contact = () => {
  return (
    <section className="relative overflow-hidden min-h-screen bg-[#081b29] text-white flex items-center justify-center px-6 py-20">
      {/* Background Blur */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-purple-600/20 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-500/20 blur-[120px] rounded-full"></div>

      <div className="relative max-w-4xl w-full bg-white/5 backdrop-blur-lg border border-white/10 rounded-3xl p-8 md:p-12 shadow-xl">
        {/* Heading */}
        <div className="text-center">
          <p className="uppercase tracking-widest text-cyan-400">
            Let's Connect
          </p>

          <h2 className="text-5xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mt-2">
            Contact Me
          </h2>

          <p className="text-gray-400 mt-5 max-w-xl mx-auto leading-7">
            I'm always open to discussing new opportunities, job &
            internship projects or collaborations. Let's build something
            amazing together.
          </p>

          <div className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/30 text-green-400 px-4 py-2 rounded-full mt-6">
            🟢 Available for Job & Internship
          </div>
        </div>

        {/* Contact Cards */}
        <div className="grid md:grid-cols-2 gap-6 mt-12">
          {contactInfo.map((item) => (
            <div
              key={item.title}
              className="flex items-center gap-5 bg-[#102734] rounded-2xl p-5 border border-white/10 hover:border-cyan-400 hover:-translate-y-1 transition-all"
            >
              <div
                className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl ${item.iconBg} ${item.iconColor}`}
              >
                {item.icon}
              </div>

              <div>
                <p className="text-gray-400 text-sm">
                  {item.title}
                </p>

                <a
                  href={item.href}
                  className="font-semibold hover:text-cyan-400 transition break-all"
                >
                  {item.value}
                </a>
              </div>
            </div>
          ))}

          {/* Location */}
          <div className="flex items-center gap-5 bg-[#102734] rounded-2xl p-5 border border-white/10 hover:border-cyan-400 hover:-translate-y-1 transition-all">
            <div className="w-14 h-14 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-400 text-2xl">
              📍
            </div>

            <div>
              <p className="text-gray-400 text-sm">
                Location
              </p>

              <p className="font-semibold">
                Gomati Nagar, Lucknow, Uttar Pradesh, India
              </p>
            </div>
          </div>

          {/* Social */}
          <div className="flex items-center gap-5 bg-[#102734] rounded-2xl p-5 border border-white/10">
            <div className="w-14 h-14 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400 text-2xl">
              🌐
            </div>

            <div>
              <p className="text-gray-400 text-sm mb-2">
                Social Profiles
              </p>

              <div className="flex gap-4 text-2xl">
                <a
                  href="https://github.com/contactrajanshukla-career"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-400 hover:scale-110 transition"
                  aria-label="GitHub"
                >
                  <FaGithub />
                </a>

                <a
                  href="https://www.linkedin.com/in/rajan-shukla-7b39a7332/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-cyan-400 hover:scale-110 transition"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;