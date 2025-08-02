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
  const roles = ['Full-Stack Developer', 'Software Engineer', 'Problem Solver', 'ML Enthusiast'];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
      },
    },
  };

  return (
    <section className="min-h-screen flex items-center justify-center relative animated-bg overflow-hidden" id="home">
      {/* Floating particles background */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-primary/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.8, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <motion.div
        ref={ref}
        className="container mx-auto px-6 text-center z-10"
        variants={containerVariants}
        initial="hidden"
        animate={inView ? 'visible' : 'hidden'}
      >
        <motion.div
          variants={itemVariants}
          className="glass-strong rounded-3xl p-8 md:p-12 max-w-4xl mx-auto"
        >
          <motion.h1
            variants={itemVariants}
            className="text-4xl md:text-7xl font-bold mb-6 gradient-text"
          >
            Venkata Ganapathi
            <br />
            Subramanian V
          </motion.h1>

          <motion.div
            variants={itemVariants}
            className="text-xl md:text-3xl font-semibold mb-8 h-12 flex items-center justify-center"
          >
            <span className="text-foreground">Hi, I'm a </span>
            <motion.span
              key={currentRole}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="text-primary ml-2 typing"
            >
              {roles[currentRole]}
            </motion.span>
          </motion.div>

          <motion.p
            variants={itemVariants}
            className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Passionate software engineer with expertise in machine learning, full-stack development, 
            and creating innovative solutions. I love building applications that make a difference.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8"
          >
            <Button
              size="lg"
              className="hover-glow neon-glow-cyan bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg"
            >
              <Download className="mr-2" size={20} />
              Download Resume
            </Button>
            
            <div className="flex gap-4">
              <Button
                variant="outline"
                size="lg"
                className="glass hover-glow border-primary/50 hover:border-primary text-primary"
                asChild
              >
                <a
                  href="https://github.com/venkatagnpathi"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Github size={20} />
                </a>
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                className="glass hover-glow border-secondary/50 hover:border-secondary text-secondary"
                asChild
              >
                <a
                  href="https://linkedin.com/in/venkatagnpathi"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Linkedin size={20} />
                </a>
              </Button>
              
              <Button
                variant="outline"
                size="lg"
                className="glass hover-glow border-accent/50 hover:border-accent text-accent"
                asChild
              >
                <a href="mailto:venkatagnpathi@gmail.com">
                  <Mail size={20} />
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-primary text-3xl"
            >
              ↓
            </motion.div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default HeroSection;