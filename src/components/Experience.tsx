import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

const experiences = [
  {
    title: "Full-Stack Intern",
    company: "ByteCommit",
    period: "April 2025 – August 2025",
    description: [
      "Collaborated and built scalable full-stack web apps using React.js, Node.js, and MongoDB",
      "Designed and implemented RESTful APIs to streamline communication between frontend and backend",
      "Worked on bug fixing, testing, and optimization, improving performance and user experience",
    ],
  },
  {
    title: "UI Intern",
    company: "Octopyder",
    period: "August 2024 – November 2024",
    description: [
      "Assisted in designing and developing responsive UI components with HTML, CSS, and JavaScript",
      "Enhanced UI based on client feedback, ensuring accessibility and cross-browser compatibility",
      "Collaborated with senior dev to implement UI/UX best practices and improve page loading speeds",
    ],
  },
];

const Experience = () => {
  return (
    <section className="relative py-32 px-6 overflow-hidden">
      <div className="container mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
            Experience
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto" />
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-secondary to-primary" />

          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={`relative mb-16 md:mb-24 ${
                index % 2 === 0 ? "md:pr-1/2 md:text-right" : "md:pl-1/2 md:ml-auto"
              }`}
            >
              {/* Timeline dot */}
              <div className="absolute left-0 md:left-1/2 top-0 w-4 h-4 bg-primary rounded-full -translate-x-1.5 md:-translate-x-2 shadow-glow-cyan">
                <div className="absolute inset-0 bg-primary rounded-full animate-ping opacity-75" />
              </div>

              <div className={`ml-8 md:ml-0 ${index % 2 === 0 ? "md:mr-8" : "md:ml-8"}`}>
                <div className="bg-card border border-border rounded-xl p-8 hover:border-primary hover:shadow-glow-cyan transition-all duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    <Briefcase className="w-5 h-5 text-primary" />
                    <span className="text-sm text-muted-foreground">{exp.period}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-foreground mb-2">
                    {exp.title}
                  </h3>
                  <p className="text-lg text-secondary font-semibold mb-4">
                    {exp.company}
                  </p>
                  <ul className="space-y-3 text-muted-foreground">
                    {exp.description.map((item, i) => (
                      <li key={i} className="flex items-start gap-3">
                        <span className="text-primary mt-1.5">▹</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
