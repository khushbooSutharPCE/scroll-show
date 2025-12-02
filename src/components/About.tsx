import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const About = () => {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [100, 0, 0, -100]);

  return (
    <section ref={ref} className="relative py-32 px-6 overflow-hidden">
      <motion.div
        style={{ opacity, y }}
        className="container mx-auto max-w-4xl"
      >
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-foreground">
            About Me
          </h2>
          <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl text-muted-foreground leading-relaxed mb-8"
        >
          Frontend Developer with expertise in React.js, experienced in leading cross-functional teams. 
          Passionate about creating high-performance, user-friendly applications with clean and scalable architecture.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="grid md:grid-cols-2 gap-8"
        >
          <div className="bg-card border border-border rounded-xl p-6 hover:border-primary transition-colors duration-300">
            <h3 className="text-2xl font-semibold mb-4 text-foreground">Education</h3>
            <p className="text-muted-foreground">
              <span className="font-semibold text-foreground">B.Tech</span>
              <br />
              Poornima College of Engineering, Jaipur
              <br />
              July 2022 - Present
            </p>
          </div>

          <div className="bg-card border border-border rounded-xl p-6 hover:border-secondary transition-colors duration-300">
            <h3 className="text-2xl font-semibold mb-4 text-foreground">Contact</h3>
            <p className="text-muted-foreground">
              <span className="font-semibold text-foreground">Phone:</span> +91 7891807877
              <br />
              <span className="font-semibold text-foreground">Location:</span> Jaipur, India
            </p>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default About;
