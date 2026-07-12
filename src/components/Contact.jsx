import { FaLinkedin, FaEnvelope, FaPhone } from "react-icons/fa";

const Contact = () => {
  return (
    <section id="contact" className="py-24">

      <div className="max-w-5xl mx-auto px-6 text-center">

        <h2 className="text-4xl font-bold mb-10">
          Contact Me
        </h2>

        <div className="glass rounded-2xl p-10">

          <p className="mb-4">
            <FaPhone className="inline mr-2" />
            7337438092
          </p>

          <p className="mb-4">
            <FaEnvelope className="inline mr-2" />
            buddarthirahul@gmail.com
          </p>

          <p>
            <FaLinkedin className="inline mr-2" />
            linkedin.com/in/rahul-buddarthi-a65a6826b
          </p>

        </div>

      </div>
    </section>
  );
};

export default Contact;