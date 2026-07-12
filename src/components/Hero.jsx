import { motion } from "framer-motion";
import { FaBug } from "react-icons/fa";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center">

      <div className="max-w-7xl mx-auto px-6">

        <motion.div
          initial={{ opacity:0,y:50 }}
          animate={{ opacity:1,y:0 }}
        >

          <h3 className="text-blue-400 text-xl mb-3">
            Hello, I'm
          </h3>

          <h1 className="text-6xl font-bold">
            Rahul Buddarthi
          </h1>

          <h2 className="text-3xl text-gray-300 mt-4">
            Software Test Engineer
          </h2>

          <p className="max-w-2xl mt-6 text-gray-400">
            2.3+ years of experience in Manual Testing,
            API Testing, Mobile Testing and Web Testing
            across Gaming and Ed-Tech domains.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="/resume.pdf"
              className="bg-blue-600 px-6 py-3 rounded-lg"
            >
              Download Resume
            </a>

            <a
              href="#contact"
              className="border border-blue-600 px-6 py-3 rounded-lg"
            >
              Contact Me
            </a>
          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default Hero;