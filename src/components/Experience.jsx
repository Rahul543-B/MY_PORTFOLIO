import { motion } from "framer-motion";

const experiences = [
  {
    company: "Capital QA Private Limited",
    period: "Dec 2025 - Present",
    points: [
      "Validated admin and student modules",
      "Performed API validation using Bearer Tokens",
      "Executed end-to-end student workflows",
      "Worked in Agile Scrum environment"
    ]
  },
  {
    company: "Fabzen Technologies Pvt Ltd",
    period: "Jan 2024 - Nov 2025",
    points: [
      "Performed Web and Mobile Game Testing",
      "Regression Testing",
      "Integration Testing",
      "API Testing using Postman"
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold mb-10">
          Experience
        </h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="glass p-8 rounded-2xl"
            >
              <h3 className="text-2xl font-bold text-blue-400">
                {exp.company}
              </h3>

              <p className="text-gray-400 mb-4">
                {exp.period}
              </p>

              <ul className="list-disc ml-6 space-y-2">
                {exp.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;