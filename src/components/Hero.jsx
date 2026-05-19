import { FaGithub, FaLinkedin } from "react-icons/fa";

function Hero() {
  return (
    <section className="pt-32 pb-20 bg-white">

      <div className="max-w-6xl mx-auto px-6 text-center">

        <h1 className="text-5xl font-bold mb-4">
          Hi, I'm
          <span className="text-blue-600"> Anshul Chouhan</span>
        </h1>

        <h2 className="text-2xl text-gray-600 mb-6">
          MERN Stack Developer
        </h2>

        <p className="max-w-2xl mx-auto text-lg text-gray-600 leading-8">
          Passionate MERN Stack Developer skilled in building responsive
          full-stack web applications using MongoDB, Express.js,
          React.js, and Node.js.
        </p>

        <div className="flex justify-center gap-5 mt-8">

          <a
            href="https://github.com/Anshul-Chouhan27"
            target="_blank"
            className="bg-black text-white px-6 py-3 rounded-lg flex items-center gap-2"
          >
            <FaGithub />
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/anshul-chouhan-826146318"
            target="_blank"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg flex items-center gap-2"
          >
            <FaLinkedin />
            LinkedIn
          </a>

        </div>

      </div>
    </section>
  );
}

export default Hero;