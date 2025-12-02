import { motion } from "framer-motion";
import { Code2, Database, Server, Cloud, TestTube, Users, BarChart3, Radar } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { useState } from "react";
import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar as RechartsRadar,
  ResponsiveContainer,
  Legend,
  Tooltip,
} from "recharts";

const skills = [
  {
    category: "Frontend",
    icon: Code2,
    items: [
      { name: "HTML5, CSS3, JavaScript (ES6+)", level: 95 },
      { name: "React.js, Next.js", level: 90 },
      { name: "Tailwind CSS, Bootstrap", level: 88 },
      { name: "Responsive & Accessible UI Design", level: 85 },
    ],
    color: "primary",
  },
  {
    category: "Backend",
    icon: Server,
    items: [
      { name: "Node.js, Express.js", level: 88 },
      { name: "RESTful API Design", level: 85 },
      { name: "Authentication & Authorization", level: 82 },
      { name: "MVC Architecture & Clean Code", level: 80 },
    ],
    color: "secondary",
  },
  {
    category: "Databases",
    icon: Database,
    items: [
      { name: "MongoDB, Mongoose", level: 85 },
      { name: "MySQL / PostgreSQL", level: 80 },
      { name: "Database Design & Optimization", level: 78 },
      { name: "ORMs / Query Builders", level: 75 },
    ],
    color: "primary",
  },
  {
    category: "DevOps & Cloud",
    icon: Cloud,
    items: [
      { name: "Git & GitHub / GitLab", level: 90 },
      { name: "CI/CD Basics", level: 75 },
      { name: "Docker Containerization", level: 72 },
      { name: "Vercel, Netlify, AWS", level: 80 },
    ],
    color: "secondary",
  },
  {
    category: "Testing & Tools",
    icon: TestTube,
    items: [
      { name: "Postman / Thunder Client", level: 90 },
      { name: "Jest / Mocha", level: 75 },
      { name: "ESLint, Prettier", level: 88 },
      { name: "VS Code, Chrome DevTools", level: 92 },
    ],
    color: "primary",
  },
  {
    category: "Soft Skills",
    icon: Users,
    items: [
      { name: "Problem Solving & Debugging", level: 90 },
      { name: "Clean, Maintainable Code", level: 88 },
      { name: "Team Collaboration", level: 85 },
      { name: "Agile Methodologies", level: 80 },
    ],
    color: "secondary",
  },
];

const Skills = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [viewMode, setViewMode] = useState<"bars" | "radar">("bars");

  // Prepare data for radar chart
  const radarData = skills[0].items.map((_, itemIndex) => {
    const dataPoint: any = { skill: "" };
    skills.forEach((skillCategory) => {
      if (skillCategory.items[itemIndex]) {
        dataPoint[skillCategory.category] = skillCategory.items[itemIndex].level;
        if (!dataPoint.skill) {
          dataPoint.skill = skillCategory.items[itemIndex].name.split(",")[0];
        }
      }
    });
    return dataPoint;
  });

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
          <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto mb-8" />
          
          {/* Toggle Switch */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex items-center justify-center gap-4"
          >
            <button
              onClick={() => setViewMode("bars")}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                viewMode === "bars"
                  ? "bg-primary text-primary-foreground shadow-glow-cyan"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              Progress Bars
            </button>
            <button
              onClick={() => setViewMode("radar")}
              className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                viewMode === "radar"
                  ? "bg-secondary text-secondary-foreground shadow-glow-pink"
                  : "bg-card border border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              <Radar className="w-4 h-4" />
              Radar Chart
            </button>
          </motion.div>
        </motion.div>

        {viewMode === "bars" ? (
          <div className="grid md:grid-cols-2 gap-8">
            {skills.map((skill, index) => {
            const Icon = skill.icon;
            const isHovered = hoveredIndex === index;
            
            return (
              <motion.div
                key={skill.category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onHoverStart={() => setHoveredIndex(index)}
                onHoverEnd={() => setHoveredIndex(null)}
                className={`bg-card border rounded-xl p-8 transition-all duration-300 ${
                  isHovered
                    ? skill.color === "primary"
                      ? "border-primary shadow-glow-cyan"
                      : "border-secondary shadow-glow-pink"
                    : "border-border"
                }`}
              >
                <div className="flex items-center gap-4 mb-8">
                  <motion.div
                    animate={{
                      scale: isHovered ? 1.1 : 1,
                    }}
                    className={`p-3 rounded-lg transition-colors duration-300 ${
                      skill.color === "primary"
                        ? "bg-primary/10"
                        : "bg-secondary/10"
                    }`}
                  >
                    <Icon
                      className={`w-6 h-6 ${
                        skill.color === "primary"
                          ? "text-primary"
                          : "text-secondary"
                      }`}
                    />
                  </motion.div>
                  <h3 className="text-2xl font-semibold text-foreground">
                    {skill.category}
                  </h3>
                </div>

                <div className="space-y-6">
                  {skill.items.map((item, itemIndex) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.5, delay: index * 0.1 + itemIndex * 0.05 }}
                      className="space-y-2"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium text-foreground">
                          {item.name}
                        </span>
                        <motion.span
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.5, delay: index * 0.1 + itemIndex * 0.05 + 0.3 }}
                          className={`text-xs font-semibold ${
                            skill.color === "primary"
                              ? "text-primary"
                              : "text-secondary"
                          }`}
                        >
                          {item.level}%
                        </motion.span>
                      </div>
                      <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: index * 0.1 + itemIndex * 0.05 + 0.2 }}
                      >
                        <Progress
                          value={item.level}
                          className={`h-2 ${
                            skill.color === "primary"
                              ? "[&>div]:bg-primary"
                              : "[&>div]:bg-secondary"
                          }`}
                        />
                      </motion.div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="bg-card border border-border rounded-xl p-8 mt-8"
          >
            <ResponsiveContainer width="100%" height={600}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="hsl(var(--border))" />
                <PolarAngleAxis
                  dataKey="skill"
                  tick={{ fill: "hsl(var(--foreground))", fontSize: 12 }}
                />
                <PolarRadiusAxis
                  angle={90}
                  domain={[0, 100]}
                  tick={{ fill: "hsl(var(--muted-foreground))" }}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "0.5rem",
                    color: "hsl(var(--foreground))",
                  }}
                />
                <Legend
                  wrapperStyle={{
                    paddingTop: "20px",
                    color: "hsl(var(--foreground))",
                  }}
                />
                {skills.map((skill, index) => (
                  <RechartsRadar
                    key={skill.category}
                    name={skill.category}
                    dataKey={skill.category}
                    stroke={
                      skill.color === "primary"
                        ? "hsl(var(--primary))"
                        : "hsl(var(--secondary))"
                    }
                    fill={
                      skill.color === "primary"
                        ? "hsl(var(--primary))"
                        : "hsl(var(--secondary))"
                    }
                    fillOpacity={0.3}
                  />
                ))}
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Skills;
