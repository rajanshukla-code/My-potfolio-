import myPic from "./my_pic.jpg";

const Hero = ({darkMode, setDarkMode}) => {
  return (
    <div className={(darkMode? "bg-[#012632] text-white" : "bg-white text-black")}>
      <section className="h-[90vh] w-full flex justify-center bg-transparent px-4">
        <div className="max-w-6xl w-full flex flex-col md:flex-row items-center justify-between gap-10">

          {/* Text */}
          <div className="text-center md:text-left order-2 md:order-1">
            <h1 className="text-4xl md:text-5xl font-bold text-[#7644c2]">
              Hello, I'm Rajan Shukla 
            </h1>

            <p className="text-xl md:text-2xl font-semibold mt-4 ">
              React Developer | Frontend Developer
            </p>

            <p className="mt-4 max-w-xl ">
             I am a React Developer skilled in React.js, JavaScript, and modern UI design. I enjoy building responsive and user-friendly web applications and continuously improving my development skills.
            </p>

            <div className="mt-6">
              <a
                href="/Projects"
                className="bg-[#4a2582] text-white px-6 py-3 rounded-lg hover:bg-[#361a5f] transition"
              >
                View Projects
              </a>
            </div>
          </div>

          {/* Image */}
          <div className="flex justify-center order-1 md:order-2">
            <img
              src={myPic}
              alt="Rajan Shukla"
              className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full border-4 border-[#4a2582] shadow-lg"
            />
          </div>

        </div>
      </section>
    </div>
  );
};

export default Hero;

//bg-[#012632]