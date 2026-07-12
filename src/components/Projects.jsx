const projects = [
  {
    title:"Ed-Tech Platform",
    desc:"Student and Admin module testing with API validation"
  },
  {
    title:"Empire Game",
    desc:"Functional, Performance and API testing"
  },
  {
    title:"Cloudzenia",
    desc:"Cross Browser Testing and UI Validation"
  },
  {
    title:"PayIt",
    desc:"Payment transaction and wallet testing"
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-24">

      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-10">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          {projects.map((project) => (
            <div
              key={project.title}
              className="glass p-8 rounded-2xl hover:-translate-y-2 transition"
            >
              <h3 className="text-2xl font-bold text-blue-400">
                {project.title}
              </h3>

              <p className="mt-4 text-gray-300">
                {project.desc}
              </p>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
};

export default Projects;