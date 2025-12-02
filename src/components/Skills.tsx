import { motion } from "framer-motion";
import { Code2, Database, Laptop, Wrench } from "lucide-react";

const skills = [
  {
    category: "Languages",
    icon: Code2,
    items: ["JavaScript", "Java", "C", "C++", "Python"],
    color: "primary",
  },
  {
    category: "Frameworks & Libraries",
    icon: Laptop,
    items: ["React.js", "Node.js", "Bootstrap", "Tailwind CSS"],
    color: "secondary",
  },
  {
    category: "Databases",
    icon: Database,
    items: ["MySQL", "MongoDB"],
    color: "primary",
  },
  {
    category: "Tools",
    icon: Wrench,
    items: ["Git", "npm", "VS Code", "Webpack"],
    color: "secondary",
  },
];

const Skills = () => {
  return (
    <section className="relative py-32 px-6 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
            Technical Skills
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-card border border-border rounded-xl p-8 hover:border-primary hover:shadow-glow-cyan transition-all duration-300 group"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className={`p-3 rounded-lg bg-${skill.color}/10 group-hover:bg-${skill.color}/20 transition-colors duration-300`}>
                    <Icon className={`w-6 h-6 text-${skill.color}`} />
                  </div>
                  <h3 className="text-2xl font-semibold text-foreground">
                    {skill.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-3">
                  {skill.items.map((item) => (
                    <span
                      key={item}
                      className="px-4 py-2 bg-muted rounded-lg text-sm font-medium text-foreground hover:bg-primary hover:text-primary-foreground transition-colors duration-300 cursor-default"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
