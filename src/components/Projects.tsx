import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const projects = [
  {
    title: "Dashboard / Admin Panel",
    description: "Dynamic data visualization with dark mode, filters, charts and user management. Integrated role-based authentication and secure API endpoints for CRUD operations.",
    tech: ["React", "Chart.js", "Recharts", "Tailwind UI"],
    features: [
      "Role-based authentication",
      "Real-time data rendering",
      "Modular components",
      "Deployed on Vercel"
    ],
  },
  {
    title: "Expense Tracker",
    description: "Personal finance tracker with real-time expense categorization and visualization. Optimized backend queries reducing response time by 25%.",
    tech: ["React", "Node.js", "MongoDB", "GraphQL"],
    features: [
      "RESTful APIs with Express.js",
      "Real-time expense tracking",
      "Mobile-friendly interface",
      "Deployed on Render"
    ],
  },
  {
    title: "Modern Portfolio with Parallax",
    description: "Immersive portfolio with parallax scrolling and scroll-triggered transitions. Optimized for performance, SEO, and responsiveness.",
    tech: ["React", "Tailwind CSS", "GSAP"],
    features: [
      "Parallax scrolling effects",
      "Smooth animations",
      "SEO optimized",
      "Fully responsive"
    ],
  },
];

const Projects = () => {
  return (
    <section id="projects" className="relative py-32 px-6 bg-muted/30">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
            Featured Projects
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto" />
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Card className="h-full bg-card border-border hover:border-primary hover:shadow-glow-cyan transition-all duration-300 group">
                <CardHeader>
                  <CardTitle className="text-2xl group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {project.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <ul className="space-y-2 text-sm text-muted-foreground">
                    {project.features.map((feature, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="text-primary mt-0.5">▹</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="flex gap-4 pt-4">
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 bg-primary text-primary-foreground hover:shadow-glow-cyan"
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Demo
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
