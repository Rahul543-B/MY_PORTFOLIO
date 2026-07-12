const skills = [
  "Manual Testing",
  "API Testing",
  "Regression Testing",
  "Integration Testing",
  "Jira",
  "Postman",
  "MySQL",
  "Selenium",
  "Java",
  "SQL",
];

const Skills = () => {
  return (
    <section id="skills" className="py-24">

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-10">
          Skills
        </h2>

        <div className="grid md:grid-cols-5 gap-5">

          {skills.map((skill) => (
            <div
              key={skill}
              className="glass p-5 rounded-xl text-center hover:scale-105 transition"
            >
              {skill}
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Skills;