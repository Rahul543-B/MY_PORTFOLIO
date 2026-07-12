const certifications = [
  "SDET Training - QSpiders",
  "Java Full Stack Development - Palle Technologies"
];

const Certifications = () => {
  return (
    <section className="py-24">
      <div className="max-w-6xl mx-auto px-6">

        <h2 className="text-4xl font-bold mb-10">
          Certifications
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          {certifications.map((cert) => (
            <div
              key={cert}
              className="glass p-6 rounded-xl"
            >
              {cert}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Certifications;