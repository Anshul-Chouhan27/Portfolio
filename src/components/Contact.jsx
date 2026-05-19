import {
  FaGithub,
  FaLinkedin,
  FaEnvelope
} from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">

      <div className="max-w-5xl mx-auto px-6 text-center">

        <h2 className="text-4xl font-bold mb-8">
          Contact Me
        </h2>

        <p className="text-lg text-gray-700 mb-8">
          Feel free to connect with me for opportunities.
        </p>

        <div className="flex justify-center gap-6 flex-wrap">

          <a
            href="mailto:anshulchouhan027@gmail.com"
            className="bg-red-500 text-white px-6 py-3 rounded-lg flex items-center gap-2"
          >
            <FaEnvelope />
            Email
          </a>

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

export default Contact;