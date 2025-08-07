import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Download, Github, Linkedin, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useEffect, useState } from 'react';

const HeroSection = () => {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const [currentRole, setCurrentRole] = useState(0);
  const roles = ['Machine Learning Engineer', 'Research Assistant', 'Software Developer', 'Data Scientist'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="min-h-screen flex items-center justify-center" id="home">
      <motion.div
        ref={ref}
        className="text-center max-w-4xl mx-auto px-6"
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.8 }}
      >
        {/* Name */}
        <motion.h1
          className="text-5xl md:text-8xl font-light mb-8 text-foreground"
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          Venkata Ganapathi
          <br />
          Subramanian V
        </motion.h1>

        {/* Animated Role */}
        <motion.div
          className="text-xl md:text-2xl text-muted-foreground mb-12 h-8 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <motion.span
            key={currentRole}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
            className="typewriter"
          >
            {roles[currentRole]}
          </motion.span>
        </motion.div>

        {/* Contact Links */}
        <motion.div
          className="flex justify-center gap-6 mb-8"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : { opacity: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <Button
            variant="ghost"
            size="lg"
            className="text-muted-foreground hover:text-foreground transition-colors"
            asChild
          >
            <a
              href="https://github.com/venkata0803"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Github size={24} />
            </a>
          </Button>
          
          <Button
            variant="ghost"
            size="lg"
            className="text-muted-foreground hover:text-foreground transition-colors"
            asChild
          >
            <a
              href="https://linkedin.com/in/venkata-ganapathi-subramanian"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Linkedin size={24} />
            </a>
          </Button>
          
          <Button
            variant="ghost"
            size="lg"
            className="text-muted-foreground hover:text-foreground transition-colors"
            asChild
          >
            <a href="mailto:venkataganapathiv@gmail.com">
              <Mail size={24} />
            </a>
          </Button>
        </motion.div>

        {/* Download Resume */}
        
      </motion.div>
    </section>
  );
};

export default HeroSection;