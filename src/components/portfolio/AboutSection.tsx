import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { 
  Code, 
  Database, 
  GitBranch, 
  Brain, 
  Zap, 
  Globe,
  Server,
  Smartphone
} from 'lucide-react';

const AboutSection = () => {
  const { ref, inView } = useInView({
    threshold: 0.3,
    triggerOnce: true,
  });

  const skills = [
    { name: 'Python', level: 90, icon: Code, color: 'text-primary' },
    { name: 'JavaScript/React', level: 85, icon: Globe, color: 'text-secondary' },
    { name: 'Machine Learning', level: 88, icon: Brain, color: 'text-accent' },
    { name: 'SQL/NoSQL', level: 82, icon: Database, color: 'text-primary' },
    { name: 'Git/GitHub', level: 85, icon: GitBranch, color: 'text-secondary' },
    { name: 'Node.js/APIs', level: 80, icon: Server, color: 'text-accent' },
    { name: 'Mobile Dev', level: 75, icon: Smartphone, color: 'text-primary' },
    { name: 'DevOps', level: 70, icon: Zap, color: 'text-secondary' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { x: -50, opacity: 0 },
    visible: {
      x: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
      },
    },
  };

  const skillVariants = {
    hidden: { width: 0 },
    visible: (level: number) => ({
      width: `${level}%`,
      transition: {
        duration: 1.5,
        delay: 0.5,
      },
    }),
  };

  return (
    <section className="py-20 relative" id="about">
      <div className="container mx-auto px-6">
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="max-w-6xl mx-auto"
        >
          <motion.h2
            variants={itemVariants}
            className="text-3xl md:text-5xl font-bold text-center mb-16 gradient-text"
          >
            About Me
          </motion.h2>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Bio Section */}
            <motion.div
              variants={itemVariants}
              className="glass rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold mb-6 text-primary">
                Passionate Developer & Innovator
              </h3>
              <p className="text-muted-foreground leading-relaxed mb-6">
                I am a dedicated software engineer with a strong foundation in computer science 
                and a passion for machine learning and full-stack development. Currently pursuing 
                my Master's in Data Science at IIT Madras while gaining hands-on experience in 
                research and development.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-6">
                My expertise spans across Python development, web technologies, machine learning 
                algorithms, and database management. I enjoy tackling complex problems and 
                creating efficient, scalable solutions.
              </p>
              <div className="flex flex-wrap gap-3">
                {['AI/ML', 'Full-Stack', 'Research', 'Innovation'].map((tag) => (
                  <span
                    key={tag}
                    className="px-4 py-2 glass-strong rounded-full text-sm font-medium text-primary"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Skills Section */}
            <motion.div
              variants={itemVariants}
              className="glass rounded-2xl p-8"
            >
              <h3 className="text-2xl font-bold mb-8 text-primary">
                Technical Skills
              </h3>
              <div className="space-y-6">
                {skills.map((skill, index) => {
                  const IconComponent = skill.icon;
                  return (
                    <motion.div
                      key={skill.name}
                      variants={itemVariants}
                      className="space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <IconComponent className={`w-5 h-5 ${skill.color}`} />
                          <span className="font-medium">{skill.name}</span>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {skill.level}%
                        </span>
                      </div>
                      <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                        <motion.div
                          className={`h-full rounded-full ${
                            skill.color.includes('primary') 
                              ? 'bg-primary neon-glow-cyan' 
                              : skill.color.includes('secondary')
                              ? 'bg-secondary neon-glow-purple'
                              : 'bg-accent neon-glow-blue'
                          }`}
                          variants={skillVariants}
                          custom={skill.level}
                          initial="hidden"
                          animate={inView ? 'visible' : 'hidden'}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;