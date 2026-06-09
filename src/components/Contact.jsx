const Contact = () => {
  return (
    <section className="min-h-screen bg-[#0d2025] text-white flex items-center justify-center px-2 sm:px-6 py-16">
      <div className="max-w-2xl w-full bg-[#122a31] border border-[#1f3a42] rounded-2xl shadow-lg p-2 sm:p-8 md:p-12">

        <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">
          Contact Me
        </h2>
        <p className="text-gray-400 text-center mb-10">
          Feel free to reach out for collaborations or opportunities 🚀
        </p>

        {/* Contact Cards */}
        <div className="space-y-5">

          {/* Email */}
          <div className="flex items-center justify-between bg-[#0f1f24] p-4 rounded-xl border border-[#1f3a42] hover:border-cyan-400 transition">
          <span className="text-gray-300 ">Email</span>
            <span className="text-cyan-400 sm:font-medium">
              codewithrajanshukra@gmail.com
            </span>
          </div>

          {/* Phone */}
          <div className="flex items-center justify-between bg-[#0f1f24] p-4 rounded-xl border border-[#1f3a42] hover:border-cyan-400 transition">
            <span className="text-gray-300">Phone</span>
            <span className="text-cyan-400 font-medium">
             9026722386
            </span>
          </div>

        </div>

        {/* Button */}
        <div className="text-center mt-10">
          <a
            href="mailto:codewithrajanshukra@gmail.com"
            className="inline-block px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-black font-semibold rounded-full transition"
          >
            Send Email
          </a>
        </div>

      </div>
    </section>
  );
};

export default Contact;